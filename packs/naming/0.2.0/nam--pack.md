---
id: nam--pack
type: pack
title: Naming
fields:
  name: naming
  namespace: nam
  version: 0.2.0
  license: Apache-2.0
  publisher: trumly
  role: enrichment
  enriches:
  - about
  - design
  description: 'How things are named: name patterns that write down each naming convention, filled from fields
    on the nodes themselves (an environment''s code, a region''s short code, a component''s short name). One rule:
    every environment has a code. Other packs ship naming patterns and calculate names with derived definitions,
    and every calculated name is called `handle`, so one label choice shows them all.'
  use-when: When names follow a scheme (cloud resources, environments, tables) and people and agents should
    name new things the same way first time.
  requires:
  - core@^1.0.0
  - about@^1.1.0
  optional:
  - design@^1.0.0
---

