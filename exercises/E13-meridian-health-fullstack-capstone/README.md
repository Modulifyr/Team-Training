# E13 — Meridian Health Clinic Full-Stack Capstone

**Case pack:** [Training Case Pack — Meridian Health Clinic](https://app.notion.com/p/435b0a85286981bd9507d032d07147fc)

## Purpose

Build a supervised full-stack appointment-request exercise in an approved isolated training environment. The case pack describes a fictional clinic. All data must remain synthetic.

## Required implementation scope

Follow the assigned Full-Stack Engineer curriculum and the supervisor-approved architecture decision. The curriculum's expected stack is Next.js App Router, React, strict TypeScript, PostgreSQL, and Prisma unless the assigned ADR or environment explicitly specifies otherwise.

The exercise should demonstrate:

- an appointment-request feature with validated inputs;
- separation of presentation, application, domain, and infrastructure responsibilities;
- explicit appointment status and ownership modelling;
- server-side authorization for staff-only views;
- persistence and migration in the isolated training database;
- unit and integration tests for relevant behavior;
- documentation of security assumptions, data retention, setup, and known limitations.

The curriculum's broader capstone may also require practitioner/service selection, a staff appointment list, and controlled appointment-status transitions. Confirm the exact assigned acceptance criteria in the Notion curriculum before implementation.

## Data and security constraints

- Use synthetic patients, practitioners, services, and appointments only.
- Never use real patient information or connect to a real clinic system.
- Never use production credentials, production databases, or production endpoints.
- Do not claim regulatory compliance or production readiness.
- Validate data on the server; do not rely only on browser-side validation.
- Enforce staff authorization on the server for every staff-only operation.
- Do not expose sensitive fields in logs, error messages, screenshots, or test fixtures.
- Document what data is stored in the exercise and any retention assumptions.

## Suggested implementation sequence

1. Read the Meridian case pack and the E13 section of the Full-Stack Engineer curriculum.
2. Record assumptions and unresolved questions.
3. Create or review the architecture diagram and relevant ADR.
4. Define domain entities, relationships, and appointment status transitions.
5. Implement server-side validation and persistence.
6. Implement the patient-facing request flow.
7. Implement an authorized staff view and status update behavior.
8. Add tests for validation, permissions, status transitions, and failure cases.
9. Document setup, migrations, tests, security assumptions, and limitations.

## Submission evidence

Include in your pull request:

- architecture diagram and ADR where required;
- database schema or migration references;
- screenshots of the patient request flow and authorized staff view using synthetic data;
- test commands and actual results;
- explanation of authorization and validation;
- setup and handoff documentation;
- known limitations and unresolved questions.

## Explicitly out of scope

Do not integrate with a real practice-management system, use real patient data, deploy to production, or imply that the exercise is a functioning clinical system.

## Acceptance criteria

The implementation demonstrates sound modular boundaries, validated appointment requests, explicit state and ownership, server-side staff authorization, useful tests, synthetic-only data, and clear handoff documentation.
