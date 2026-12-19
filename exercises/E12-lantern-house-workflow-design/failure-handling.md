# Failure handling — Lantern House reservation workflow

This document describes how the designed workflow behaves when things go wrong. It is a design; nothing has been tested against a live service.

## 1. Classification: retry, reject or escalate

Not every failure should be retried. Retrying a failure that will never succeed wastes time and can hide a real problem.

| Failure | Where | Retry? | What happens |
| --- | --- | --- | --- |
| Signature missing or invalid | Intake | **No — reject** | Respond `401`. Log `event_id` (if readable), source IP and reason. More than 5 in 10 minutes raises a security alert. |
| Timestamp older than 5 minutes (possible replay) | Intake | **No — reject** | Respond `401`, log, count towards the same alert. |
| Body too large, not JSON | Intake | **No — reject** | Respond `400` or `413`. |
| Required field missing or invalid, unknown `event_type` | Validation | **No — escalate** | Respond `422`. Event parked in the review queue (encrypted). Reservations ops alerted: the sender or our mapping needs fixing. |
| Duplicate `event_id` already succeeded or in progress | Idempotency | **No — ignore** | Respond `200` with `duplicate: true`. No destination calls. |
| Stale event (lower `version` than already processed) | Ordering | **No — skip** | Mark `SKIPPED_STALE`. Log only. |
| Network timeout, connection reset | Destination | **Yes** | Retry with backoff. |
| `408`, `429`, `500`, `502`, `503`, `504` | Destination | **Yes** | Retry with backoff. For `429`, wait at least the `Retry-After` value. |
| `400`, `422` from destination | Destination | **No — escalate** | Our mapped data is wrong for that system. Dead-letter + alert. |
| `401`, `403` from destination | Destination | **No — escalate immediately** | Credential expired, revoked or missing permission. Retrying will not help and may lock the account. Dead-letter + high-priority alert. All later events for that destination are paused until fixed. |
| `404` on update/cancel (record not found) | Destination | **No — escalate** | Usually the create was missed. Dead-letter; recovery is to replay the create first. |
| `409` conflict | Destination | **No — escalate** | Manual review. |

## 2. Retry policy

- **Only the failed step is retried.** If the calendar update succeeded and the CRM failed, the retry calls the CRM only. Each step's status is stored separately against the `event_id`.
- **Backoff schedule:** 1 min → 5 min → 15 min → 60 min → 60 min, each with ±20% random jitter so many retries do not hit a recovering service at the same moment.
- **Maximum 5 attempts** per step. After the 5th failure the event goes to the dead-letter queue.
- **Every destination call is safe to repeat (idempotent):** the calendar uses `reservation_id` as an upsert key, the CRM upserts by email. A retry after an unclear failure (for example a timeout where the request actually succeeded) cannot create a duplicate calendar event or guest record.
- The internal notification is the one step that is not naturally idempotent. It is sent only once the calendar step has succeeded, and its own success is recorded so a retry of another step never re-sends it.

## 3. Duplicate events

PMS webhooks are usually "at least once": the same event can arrive twice, for example when our `202` response was lost.

- The **idempotency key is `event_id`** from the source event.
- Before any processing, the workflow inserts `event_id` into the idempotency store with status `RECEIVED`. The store has a **unique constraint**, so two copies arriving at the same moment cannot both pass: the second insert fails and is treated as a duplicate.
- Statuses: `RECEIVED` → `PROCESSING` → `SUCCEEDED` / `FAILED` / `SKIPPED_STALE`.
- A duplicate of an event in `SUCCEEDED` or `PROCESSING` is acknowledged and ignored. A duplicate of a `FAILED` event is also ignored automatically; failed events are only re-run through the manual replay path, so a sender's retry cannot bypass investigation.
- Idempotency records hold **no guest data** (event ID, reservation ID, type, version, step statuses, timestamps, attempt counts) and are kept for 30 days.
- If the vendor does not supply a unique event ID, the fallback key is `reservation_id + event_type + version`. This must be confirmed during discovery.

## 4. Failed delivery: the dead-letter queue

An event goes to the dead-letter queue when a step fails with a non-retryable error or runs out of retries.

The dead-letter record stores:
- `event_id`, `reservation_id`, `event_type`, the failed step, the last error code and message (with any guest data removed), attempt count, timestamps;
- the **minimal mapped payload, encrypted**, so it can be replayed without asking the PMS to resend.

Dead-letter payloads are deleted 14 days after the event is resolved, or 14 days after creation at the latest.

## 5. Alerting

Alerts go to an internal on-call channel (owner: Modulifyr workflow owner) and, for issues staff must act on, the reservations manager. **Alerts never contain guest names, emails or phone numbers** — only `event_id`, `reservation_id`, step and error code.

| Trigger | Severity | Who |
| --- | --- | --- |
| Any event enters the dead-letter queue | Medium | Workflow owner |
| `401`/`403` from any destination (credential problem) | High | Workflow owner, immediately |
| More than 5 signature failures in 10 minutes | High | Workflow owner (possible attack or misconfigured secret) |
| Any `RECEIVED` or `PROCESSING` event older than 30 minutes | Medium | Workflow owner (workflow stuck) |
| Validation failure (`422`) | Low, daily summary | Workflow owner + reservations manager |
| No events received for 24 h during expected business | Low | Workflow owner (sender may have stopped) |

## 6. Manual recovery

Runbook for an event in the dead-letter queue:

1. **Diagnose** using the alert's `event_id`: read the dead-letter record and the step error code.
2. **Fix the cause**: renew the credential, correct the mapping, or create the missing record. For a `404` on update, first replay the original `reservation.created` event.
3. **Replay** with the separate "Replay event" workflow: it takes an `event_id`, decrypts the stored payload, resets the failed step to `PENDING` and re-enters the main workflow at the stale-event check. Steps that already succeeded are not repeated.
4. **Confirm** the event reaches `SUCCEEDED` and record who replayed it and why.
5. If the event cannot be recovered (for example the payload expired), the reservations manager updates the calendar/CRM by hand from the PMS and the record is closed as `RESOLVED_MANUALLY`.

**Reconciliation (if the PMS offers a read API):** a daily check compares the next 30 days of reservations in the PMS with the calendar and lists any mismatch for staff. This catches events that were never sent. It depends on API access that is not yet confirmed.

## 7. System ownership

| System | Owns | Owner (to confirm) |
| --- | --- | --- |
| PMS / booking engine | Room availability and reservation status (source of truth) | Reservations manager |
| Staff calendar | A read-only copy of reservations for planning; never edited by hand for synced events | Reservations manager |
| CRM / guest communication platform | Guest contact record and marketing preferences | General manager |
| n8n workflow, idempotency store, dead-letter queue | Moving and transforming events; delivery status | Modulifyr (workflow owner) |

The system that owns availability is an open question in the case pack (§4). This design assumes the PMS owns it; if that changes, the workflow direction may need to change too.
