---
id: aws
type: name-pattern
title: AWS resources
plane: hst--names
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
AWS has no official abbreviation list, so the last part says what the resource is for in the design (db for a database, svc for compute, q for a queue), not which AWS product it is. The workload part is the `short-name` of the design node the service details, the environment part is that environment's `code`, and the region part is its region's `short`. Put the same parts in tags (Workload, Environment) so names and billing agree.