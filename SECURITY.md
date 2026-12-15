# Security Policy for Training Repositories

## Scope

This repository is a training environment. It must not contain production secrets, real customer information, or live service credentials.

## Do not commit

- passwords, API keys, access tokens, OAuth secrets, private keys, or recovery codes;
- production environment files or database connection strings;
- real patient, customer, employee, or guest information;
- private data copied from company systems;
- unredacted logs or screenshots containing personal or confidential information.

Use synthetic or fictional data only.

## If you expose a secret

1. Stop using the exposed credential.
2. Notify the training supervisor immediately.
3. Follow the supervisor's instructions to revoke or rotate the credential.
4. Remove the exposed value from the repository history only under supervisor direction. Deleting it in a later commit does not make an exposed secret safe.

## Report a security concern

Report suspected exposure, unauthorized access, or unsafe handling directly to the Modulifyr training supervisor. Do not publish details in a public issue or discussion.
