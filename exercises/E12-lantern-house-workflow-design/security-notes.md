# Security notes — Lantern House reservation workflow

Design only. Uses synthetic data; no real guest details, credentials, tokens or production endpoints appear anywhere in this submission.

## 1. Credential handling

- **No secrets in the repository, workflow export or documents.** Shared webhook secrets and destination API keys live only in n8n's encrypted credentials store. Exported workflow JSON references credentials by name, never by value.
- **n8n encryption key** (`N8N_ENCRYPTION_KEY`) is set by the hosting environment's secret manager, not in a `.env` file committed to Git.
- **Least privilege:** each destination credential gets only what the workflow needs — calendar: write events on one calendar; CRM: create/update contacts only, no export or delete; notification: post to one channel.
- **Separate credentials per environment** (test vs production) so a test run can never write to live systems.
- **Webhook signing secret rotation:** the intake accepts the current and the previous secret for a short overlap window (for example 24 hours), so the secret can be rotated without dropping events. Rotate on a schedule and immediately if exposure is suspected.
- **Credential failures are not retried.** A `401`/`403` from a destination raises a high-priority alert and pauses that destination, so a revoked key does not trigger repeated failed logins.
- If a secret is exposed: stop using it, tell the supervisor/owner immediately, rotate it, and review access logs (per the repository `SECURITY.md`).

## 2. Protecting the intake

- HTTPS only; plain HTTP is refused.
- Every request must carry a valid **HMAC-SHA256 signature** over `timestamp + "." + raw body`, checked with a constant-time comparison.
- **Replay protection:** timestamps older than 5 minutes are rejected, and the idempotency check stops an old valid event being processed again.
- Body size limit (64 KB) and strict JSON parsing.
- The webhook URL is long and random, but security does not depend on it being secret.
- The n8n editor is not publicly reachable and requires login with 2FA.

## 3. Protecting guest information

- **Data minimisation:** only the fields in `field-mapping.md` are mapped. `special_requests` (free text that may contain health or dietary information) and all payment data are dropped and never stored by the workflow.
- **Each destination gets only what it needs:** the shared staff calendar shows room, dates, party size and reservation ID — no guest name or contact details. Staff notifications use the first name only. Full contact details go only to the CRM.
- **Logs contain metadata only:** `event_id`, `reservation_id`, event type, step, status, HTTP code, attempt and duration. Never names, emails, phone numbers or raw payloads. Error messages from destinations are cleaned of guest data before logging.
- **Alerts** carry `event_id`, step and error code only.
- **n8n execution history** is configured not to keep data for successful runs and to prune failed runs quickly, because n8n otherwise stores full payloads.
- **Storage and retention:**

| Store | Guest data? | Retention |
| --- | --- | --- |
| Idempotency table | No | 30 days |
| Operational logs | No | 30 days |
| Dead-letter / review queue | Minimal mapped payload, **encrypted** | Deleted 14 days after resolution, 14 days after creation at most |
| n8n execution history | Payloads (failed runs only) | Pruned within 7 days |

- **Access:** only the workflow owner can open the dead-letter queue and run the replay workflow; every replay is recorded (who, when, why).
- **Data location:** if n8n Cloud or any third-party tool is used, the client must approve where guest data is processed before go-live.

## 4. Open questions to confirm before building

- Which PMS is used, and does it support signed webhooks? If it cannot sign requests, another way to authenticate the sender is needed (for example mutual TLS or an IP allow-list plus a token), to be agreed with the supervisor.
- Which CRM or guest communication platform is used, and what permissions can be granted?
- Who at Lantern House receives operational alerts, and through which channel?
- Any legal or contractual requirements on where guest data may be stored.
