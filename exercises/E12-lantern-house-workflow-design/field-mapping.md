# Field mapping — Lantern House reservation event

## Important assumption

The case pack does **not** name Lantern House's PMS or booking engine, and does not confirm that it offers an API or webhooks (case pack §4). The event below is a **synthetic mock event** designed for this exercise. Every field name must be re-checked against the real vendor's documentation once the PMS is confirmed. Nothing here has been tested against a live system.

## Mock source event (synthetic)

```json
{
  "event_id": "evt_01HX7Q2M9K3T5N8R4W6Y0Z1A2B",
  "event_type": "reservation.created",
  "occurred_at": "2026-12-19T08:15:30Z",
  "reservation": {
    "reservation_id": "LH-RES-000123",
    "version": 1,
    "status": "confirmed",
    "room_type": "Garden Double",
    "room_number": "7",
    "check_in": "2027-01-14",
    "check_out": "2027-01-16",
    "adults": 2,
    "children": 0,
    "channel": "website",
    "guest": {
      "first_name": "Alex",
      "last_name": "Example",
      "email": "alex.example@example.com",
      "phone": "+977-9800000000"
    },
    "special_requests": "Late arrival, around 22:00",
    "payment": { "card_last4": "4242", "amount_due": "..." }
  }
}
```

Headers sent with the event: `X-LH-Signature` (HMAC-SHA256 of `timestamp + "." + raw body`), `X-LH-Timestamp` (Unix seconds), `Content-Type: application/json`.

Event types in scope: `reservation.created`, `reservation.modified`, `reservation.cancelled`. Any other type is rejected with 422 and logged.

## Mapping table

Destinations (synthetic, to be confirmed in discovery):
- **CAL** — staff calendar (one event per reservation)
- **CRM** — guest record in the CRM or guest communication platform
- **NOTIFY** — internal staff notification (reservations team channel or email)
- **LOG** — operational log and idempotency store (no guest data)

| Source field | Required | Validation | Transformation | Destination field |
| --- | --- | --- | --- | --- |
| `event_id` | Yes | Non-empty string, max 64 chars | None | LOG `idempotency.event_id` (primary key) |
| `event_type` | Yes | One of the three types above | None | LOG `event_type`; decides the route (create / update / cancel) |
| `occurred_at` | Yes | ISO 8601 UTC timestamp, not more than 24 h in the future | Store as UTC | LOG `occurred_at` |
| `reservation.reservation_id` | Yes | Matches `^LH-RES-\d{6}$` (mock format) | None | CAL `external_id` (upsert key) · CRM `last_reservation_ref` · LOG `reservation_id` |
| `reservation.version` | Yes | Integer ≥ 1 | Compared with last processed version for this reservation; lower = stale, skipped | LOG `reservation_version` |
| `reservation.status` | Yes | One of `confirmed`, `modified`, `cancelled` | Map to calendar status: confirmed/modified → `busy`, cancelled → event deleted or marked `cancelled` | CAL `status` |
| `reservation.room_type` | Yes | Non-empty, max 60 chars | Trim | CAL `title` = `"{room_type} · Room {room_number}"` |
| `reservation.room_number` | No | Max 10 chars | Omitted from title if missing | CAL `title` |
| `reservation.check_in` | Yes | ISO date; before `check_out` | Combine with property check-in time 14:00, timezone Asia/Kathmandu (to confirm) | CAL `start` |
| `reservation.check_out` | Yes | ISO date; after `check_in`; stay ≤ 30 nights | Combine with check-out time 11:00, same timezone | CAL `end` |
| `reservation.adults` | Yes | Integer 1–4 | None | CAL `description` ("2 adults, 0 children") |
| `reservation.children` | No | Integer 0–4, default 0 | Default 0 | CAL `description` |
| `reservation.channel` | No | Short string | Lower-case | CRM `source` |
| `guest.first_name` | Yes | 1–80 chars | Trim | CRM `first_name` · NOTIFY greeting line (first name only) |
| `guest.last_name` | Yes | 1–80 chars | Trim | CRM `last_name` (not sent to NOTIFY or CAL) |
| `guest.email` | Yes | Valid email format | Trim, lower-case | CRM `email` (upsert key) |
| `guest.phone` | No | E.164-like format | Strip spaces | CRM `phone` |
| `special_requests` | — | — | **Not mapped.** Free text may contain health, dietary or other sensitive details. Staff read it in the PMS. | Dropped |
| `payment.*` | — | — | **Not mapped and never stored.** Payment stays in the PMS. | Dropped |
| Any other field | — | — | Ignored (only required fields are mapped) | Dropped |

## Notes

- **Calendar is guest-anonymous.** The calendar event shows room, dates and party size only, plus the reservation ID so staff can look the guest up in the PMS. Names and contact details do not appear in a shared calendar.
- **Cancelled events** update the existing calendar event by `external_id`; they never create a new one. The CRM record is kept (it is the guest's contact record) but `last_reservation_status` is set to `cancelled`.
- **Modified events** use the same upsert path as created events. The `version` check stops an older modification overwriting a newer one if events arrive out of order.
- **Timezone and check-in/check-out times** are assumptions and must be confirmed with the property.
