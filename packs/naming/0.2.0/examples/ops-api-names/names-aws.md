---
id: names-aws
type: name-pattern
title: AWS resources
plane: nam--names
fields:
  scope: AWS resources (databases, services, queues)
  pattern: <workload>-<environment>-<region>-<kind>
  example: ops-prd-euw2-db
  case: kebab
  max-length: 63
links:
- type: describes
  to: hst--type-cloud-service
---
The workload part is `ops`, the `short-name` of the design node. The last part says what the resource is for in the design, not which AWS product it is.
