---
id: nam--derived-handle
type: derived
title: Environment handle
fields:
  name: handle
  label: Environment handle
  description: The short code of an environment, from its code field.
  template: '{code}'
  applies_to:
    type: environment
  enabled: true
  pack: naming@0.2.0
---
Each environment shows its `code` (`prd`, `dev`), so it can be labelled and searched by it. Set `code` on the environment; until then it is reported as incomplete.
