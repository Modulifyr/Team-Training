# E12 — Lantern House Integration Workflow Design

**Case pack:** [Training Case Pack — Lantern House](https://app.notion.com/p/435b0a852869819f995ae978c1a9e7b7)

## Purpose

Design the reservation-event integration described in the Lantern House exercise in the Full-Stack Engineer curriculum.

This is a design and documentation exercise. You are not required to create an n8n account, use a paid automation service, or deploy a working integration.

## Training-specific implementation decision

The Notion curriculum describes n8n as the default workflow platform. For this training run, the supervisor has approved a diagram-and-documentation assessment instead of requiring a paid n8n account or a live workflow build. Complete the deliverables below without signing up for n8n. If the curriculum wording appears inconsistent, this exercise guide records the approved practical submission for E12; raise any remaining scope question with the supervisor before proceeding.

## Case-pack engineering scope and approved training adaptation

The Lantern House case pack's engineering assignment describes a mock reservation-event integration: receive a mock event, validate its shape and signature, map required fields, prevent duplicate processing with an idempotency key, route success and failure, retry transient failures safely, record operational logs without exposing guest data, and document ownership, recovery, and alerting. The case pack names n8n as the default automation platform and says a custom TypeScript service needs a documented reason.

For this training run, the approved assessment is a **design-only submission** because a paid n8n subscription is not being provided. Do not create a paid account or connect a live system. Your diagram and supporting documents must still describe how the required workflow would behave, including the validation, idempotency, retry, failure, logging, security, and recovery requirements above. If you propose a TypeScript implementation instead, explain why it is justified; you are not required to build it for this exercise.

## Required deliverables

1. **Workflow diagram** showing the event flow from trigger to destination.
2. **Field-mapping table** identifying source fields, validation or transformation, and destination fields.
3. **Failure-handling notes** covering retries, duplicate events, failed delivery, alerting, and recovery.
4. **Security notes** explaining credential handling and protection of guest information.
5. **Implementation walkthrough** describing how you would implement the design in an automation platform such as n8n.

Use a free diagramming tool such as diagrams.net or Excalidraw. The diagram may be stored as an exported PNG/PDF or as an editable source file if the format is suitable for Git.

## Diagram expectations

Your diagram should make these stages clear where applicable:

- Event received.
- Event shape and required fields validated.
- Duplicate event checked.
- Data normalized and mapped.
- Destination request made.
- Success recorded.
- Failure routed through retry and alerting.
- Manual recovery path documented.

Do not assume that every event should be retried. Explain which failures are retryable and which should be rejected or escalated.

## Data and security constraints

- Use only the fictional data supplied in the case pack.
- Do not include real guest details, credentials, tokens, or production endpoints.
- Do not connect to a live reservation system.
- Do not claim the design has been tested against a live service.

## Suggested submission structure

```text
E12-lantern-house-workflow-design/
├── README.md
├── workflow-diagram.png
├── field-mapping.md
├── failure-handling.md
└── implementation-walkthrough.md
```

## Review

Submit the work through a pull request using the repository's Git workflow. The supervisor will assess correctness, clarity, failure handling, security, and whether the design can be implemented reliably.
