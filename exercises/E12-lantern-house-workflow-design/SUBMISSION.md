# Exercise Submission

## Exercise

- Exercise ID: E12
- Exercise title: Lantern House Integration Workflow Design
- Related case pack: Training Case Pack — Lantern House (§7 Engineering assignment)
- Date submitted: 2026-12-19

## Summary

A design-only submission for the Lantern House mock reservation-event integration, as approved for this training run. The design receives a signed reservation event, validates its signature and shape, prevents duplicate processing with an `event_id` idempotency key, skips out-of-order (stale) events, maps only the required fields, and sends them to a staff calendar, a CRM and an internal staff notification. Retryable failures are retried with backoff, one step at a time; non-retryable failures go to an encrypted dead-letter queue with alerting and a manual replay path. n8n is the chosen platform.

## Files

| File | Deliverable |
| --- | --- |
| `workflow-diagram.png` | 1. Workflow diagram (exported image) |
| `workflow-diagram.mmd` | Editable diagram source (Mermaid; GitHub renders it) |
| `field-mapping.md` | 2. Field-mapping table, with the synthetic mock event |
| `failure-handling.md` | 3. Retries, duplicates, failed delivery, alerting, recovery, system ownership |
| `security-notes.md` | 4. Credential handling and protection of guest information |
| `implementation-walkthrough.md` | 5. n8n implementation walkthrough and testing plan |

## Requirements checklist

- [x] I reviewed the exercise requirements (case pack §7 and the E12 exercise guide).
- [x] I completed the required work (all five deliverables).
- [x] I covered the success path and the failure cases (signature, validation, duplicate, stale, retryable and non-retryable destination errors).
- [x] I used synthetic or fictional data only.
- [x] I did not commit secrets or credentials.
- [x] I updated the required documentation.

## Validation

Design submission, so there is no code to run. Checks performed:

- Diagram covers every stage listed in the exercise guide: event received, shape validated, duplicate checked, data mapped, destination request, success recorded, failure routed through retry and alerting, manual recovery.
- Every mapped field has a validation rule and a destination; unmapped sensitive fields are listed as dropped.
- Every failure type is classified as retry, reject, ignore or escalate.
- No real guest data, credentials, tokens or production endpoints in any file.
- Not tested against any live service, and no n8n account was created.

## Design decisions

- **n8n, not TypeScript:** low event volume and existing-system integration; no reason for a custom service (see walkthrough).
- **`event_id` idempotency with a unique constraint**, so concurrent duplicates cannot both pass.
- **`version` check** so out-of-order modifications cannot overwrite newer data.
- **Per-step status and retry**, so a CRM failure never re-creates a calendar event or re-sends a notification.
- **`401`/`403` never retried**, because credential failures need a person, not a retry.
- **Guest-anonymous calendar and metadata-only logs**, to limit where guest data spreads.

## Limitations and open questions

- The case pack does not name the PMS or confirm API/webhook support. The mock event, field names and signature scheme are assumptions to replace once the vendor is known.
- Which system owns availability and reservation status is unconfirmed; this design assumes the PMS.
- Destinations (calendar, CRM, notification channel) are synthetic and must be confirmed.
- Whether guest confirmation messages should be sent, and for which events, is unknown, so they are left out of this design.
- Check-in/check-out times and timezone are assumptions.
- Daily reconciliation depends on a PMS read API that is not confirmed.
