---
id: nam--rule-environment-code
type: rule
title: Environments have a code
fields:
  name: Environments have a code
  statement: Every environment has a short code for use in names
  severity: warn
  applies_to:
    type: environment
  check:
    require_fields:
    - code
  pack: naming@0.2.0
---
**Why:** calculated names (cloud resources, namespaces, hostnames) read the environment's code. Without it every name for that environment is left unworked out.

**Fix:** set `code` on the environment, for example `prd`, `dev`, `sit` or `stg`.
