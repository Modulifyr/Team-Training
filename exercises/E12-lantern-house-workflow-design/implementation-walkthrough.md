# Implementation walkthrough — n8n

How I would build this design in n8n, the case pack's default automation platform. No n8n account was created and nothing was deployed or tested for this exercise.

## Why n8n and not a custom TypeScript service

The case pack says a custom TypeScript service needs a documented reason. For Lantern House there isn't one:

- Twelve rooms means a low event volume (likely tens of events a day).
- The work is connecting existing systems, which is what n8n is for, and what the Automation Layer service covers.
- n8n gives retries, credentials storage, execution history and error workflows out of the box, and is easier for the next engineer to read.

A TypeScript service would be justified only if volume grew a lot, if signature checking or ordering needed logic n8n cannot express cleanly, or if the hosting environment could not run n8n. None of these apply now.

## Setup

- **Hosting:** self-hosted n8n (or n8n Cloud, if the client approves where guest data is processed), behind HTTPS only.
- **Queue mode** with a separate worker, so the webhook can respond quickly while processing continues.
- **Postgres** as n8n's database, plus two small tables of our own: `reservation_event_idempotency` and `reservation_event_dead_letter`.
- **Environment settings:**
  - `N8N_ENCRYPTION_KEY` set and stored outside the repository (encrypts saved credentials);
  - `EXECUTIONS_DATA_SAVE_ON_SUCCESS=none` and `EXECUTIONS_DATA_PRUNE=true` with a short max age, so guest data in payloads is not kept in n8n's execution history;
  - editor protected by login with 2FA, not exposed publicly.

## Workflow 1: "Reservation event intake"

| # | n8n node | Purpose |
| --- | --- | --- |
| 1 | **Webhook** (POST, `Raw Body` on, response mode: *Using 'Respond to Webhook' node*) | Receives the event. Path is a long random string, but security does not rely on it being secret. |
| 2 | **Code** — "Verify signature" | Recomputes HMAC-SHA256 of `timestamp + "." + rawBody` with the shared secret from n8n credentials, compares using a constant-time comparison, and rejects timestamps more than 5 minutes old. |
| 3 | **IF** — signature valid? | False → **Respond to Webhook** `401`, then log. |
| 4 | **Code** — "Validate shape" | Checks required fields, types, formats and allowed `event_type` values per `field-mapping.md`. Returns a list of errors. |
| 5 | **IF** — valid? | False → insert into review queue (encrypted), **Respond to Webhook** `422`. |
| 6 | **Postgres** — "Claim event_id" | `INSERT ... ON CONFLICT (event_id) DO NOTHING RETURNING event_id`. No row returned = duplicate. |
| 7 | **IF** — new event? | No → **Respond to Webhook** `200` `{ "duplicate": true }` and stop. |
| 8 | **Respond to Webhook** `202` | Acknowledge quickly so the sender does not time out and resend. |
| 9 | **Execute Workflow** → Workflow 2 | Hands the `event_id` and validated payload to processing. |

## Workflow 2: "Reservation event processing"

| # | n8n node | Purpose |
| --- | --- | --- |
| 1 | **Postgres** — "Stale check" | Reads the highest processed `version` for this `reservation_id`. If the event's version is lower → mark `SKIPPED_STALE` and stop. |
| 2 | **Set** — "Map fields" | Builds only the mapped fields (see `field-mapping.md`). `special_requests` and `payment` are not copied. |
| 3 | **Switch** on `event_type` | Routes to create/modify (upsert) or cancel. |
| 4 | **HTTP Request / Calendar node** — "Upsert calendar" | Upsert by `external_id = reservation_id`. Node retry turned **off**; our own retry logic handles it (see below). |
| 5 | **HTTP Request / CRM node** — "Upsert guest" | Upsert by email. |
| 6 | **Slack / Email node** — "Notify staff" | Only after the calendar step succeeds. First name, room, dates, reservation ID. |
| 7 | **Postgres** — "Record step status" | After each step: status, attempt, HTTP code, duration. |
| 8 | **Code** — "Classify failure" | On error output: retryable (timeout, 408, 429, 5xx) vs not (400, 401, 403, 404, 409, 422). |
| 9 | **Postgres** — "Schedule retry" | For retryable failures under 5 attempts: set `next_attempt_at` using the backoff schedule and `Retry-After`. |
| 10 | **Postgres** — "Dead-letter" | Non-retryable or attempts exhausted: write the dead-letter record with the encrypted minimal payload. |
| 11 | **Slack / Email** — "Alert" | Sends `event_id`, step and error code only. |

Each node has **"On Error: Continue (using error output)"** so failures are routed through steps 8–11 instead of stopping the run silently.

## Workflow 3: "Retry scheduler"

- **Schedule Trigger** every minute.
- **Postgres**: select steps with status `RETRY_PENDING` and `next_attempt_at <= now()`, with a row lock so two runs never pick the same event.
- **Execute Workflow** → Workflow 2 for each, running only the failed step.

## Workflow 4: "Replay event" (manual recovery)

- **Manual Trigger** or a form with one field: `event_id`, available only to the workflow owner.
- Loads the dead-letter record, decrypts the payload, resets the failed step to `PENDING`, writes an audit entry (who, when, why) and calls Workflow 2.

## Workflow 5: "Error and health alerts"

- An n8n **Error Trigger** workflow set as the error workflow for Workflows 1–4, so an unexpected crash still alerts.
- A **Schedule Trigger** every 15 minutes checks for stuck events (older than 30 minutes in `RECEIVED`/`PROCESSING`) and for signature-failure spikes.

## Testing plan (for when a sandbox is approved)

Using synthetic events only, against mock destinations (for example a local mock HTTP server), test:

1. Valid `reservation.created` → calendar event, CRM record, one notification.
2. The same event sent twice, and twice at the same moment → processed once.
3. Bad signature and old timestamp → `401`, nothing processed.
4. Missing `check_out` → `422`, review queue entry, alert.
5. `reservation.modified` with a lower version than already processed → skipped.
6. Destination returns `503` twice then `200` → succeeds on attempt 3, only that step retried.
7. Destination returns `401` → no retry, dead-letter, high-priority alert.
8. Replay of a dead-lettered event after the fix → succeeds, completed steps not repeated.
9. Check logs and n8n execution history contain no guest names, emails or phone numbers.
