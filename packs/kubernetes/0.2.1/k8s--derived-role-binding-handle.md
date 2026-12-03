---
id: k8s--derived-role-binding-handle
type: derived
title: Role binding handle
fields:
  name: role-binding-handle
  field-name: handle
  description: A role binding is named for who gets the role, then the role.
  template: '{grants-to/title}-{grants/title}'
  applies_to:
    type: role-binding
  enabled: true
  pack: kubernetes@0.2.1
---
The title of the identity it grants to, then the title of the role it grants. A binding missing either link is reported incomplete.
