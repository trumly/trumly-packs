---
id: k8s--derived-handle
type: derived
title: Namespace handle
fields:
  name: namespace-handle
  field-name: handle
  description: 'The name a namespace has in each environment: its own name and the code of the environment its cluster serves.'
  template: '{title}-{belongs-to/runs-in/code}'
  applies_to:
    type: namespace
  enabled: true
  pack: kubernetes@0.2.0
---
A namespace is titled with its name (`ops`). The environment comes through its cluster: the cluster it belongs to runs in an environment, and the environment's `code` is the last part. Until the environment has a code the handle is reported incomplete.
