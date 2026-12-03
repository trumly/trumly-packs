---
id: codes
type: name-pattern
title: Environment codes
plane: nam--names
fields:
  scope: The short code for each environment, used inside other names
  pattern: '{code}'
  example: prd
  case: lower
  max-length: 3
links:
- type: describes
  to: dsn--type-environment
---
Use these codes and no others: `prd` production, `stg` staging, `sit` system integration test, `dev` development. Set the code on each environment with the `code` field; every pattern that names something by environment reads it from there. Three characters, lower case.
