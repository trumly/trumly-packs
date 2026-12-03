---
id: dsn--derived-environment-handle
type: derived
title: Environment handle
fields:
  name: environment-handle
  field-name: handle
  description: The short code of an environment, from its code field.
  template: '{code}'
  applies_to:
    type: environment
  enabled: true
  pack: design@1.3.0
---
Each environment shows its `code` (`prd`, `dev`), so it can be labelled and searched by it. Other packs calculate names from it: a namespace, a cloud resource or a hostname reads the code of the environment it runs in. The `code` is required on an environment (`prd`, `dev`, `sit`, `stg`); until it is set the handle is reported as incomplete.
