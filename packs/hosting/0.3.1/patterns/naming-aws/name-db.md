---
id: name-db
type: derived
title: AWS database handle
fields:
  name: aws-handle-db
  field-name: handle
  label: AWS database handle
  template: '{details/short-name}-{details/runs-in/code}-{details/runs-in/in-region/short}-db'
  applies_to:
    type: cloud-service
    kind: database
  enabled: true
---
The workload short name, the environment code, the region short code and `db`, all read from the design node this cloud service details. Set `short-name` on the component or datastore, `code` on the environment and `short` on the region. Every cloud service of kind database gets this one.

AWS has no official abbreviation list, so the last part says what the resource is for in the design (`db` for a database, `svc` for compute, `q` for a queue), not which AWS product it is. Put the same parts in tags (Workload, Environment) so names and billing agree.
