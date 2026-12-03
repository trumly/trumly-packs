---
id: derived-aws-name-svc
type: derived
title: AWS service handle
fields:
  name: aws-handle-svc
  field-name: handle
  label: AWS service handle
  template: '{details/short-name}-{details/runs-in/code}-{details/runs-in/in-region/short}-svc'
  applies_to:
    type: cloud-service
    kind: compute
  enabled: true
links:
- type: details
  to: names-aws
---
The workload short name, the environment code, the region short code and `svc`, all read from the design node this cloud service details. Set `short-name` on the component or datastore, `code` on the environment and `short` on the region. Every cloud service of kind compute gets this one.
