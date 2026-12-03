---
id: name-q
type: derived
title: AWS queue handle
fields:
  name: aws-handle-q
  field-name: handle
  label: AWS queue handle
  template: '{details/short-name}-{details/runs-in/code}-{details/runs-in/in-region/short}-q'
  applies_to:
    type: cloud-service
    kind: queue
  enabled: true
links:
- type: details
  to: aws
---
The workload short name, the environment code, the region short code and `q`, all read from the design node this cloud service details. Set `short-name` on the component or datastore, `code` on the environment and `short` on the region. Every cloud service of kind queue gets this one.
