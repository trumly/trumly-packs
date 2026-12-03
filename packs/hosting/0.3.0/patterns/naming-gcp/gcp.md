---
id: gcp
type: name-pattern
title: Google Cloud resources
plane: hst--names
fields:
  scope: Google Cloud resources (databases, services, queues)
  pattern: '{details/short-name}-{details/runs-in/code}-<kind>'
  example: ops-prd-db
  case: kebab
  max-length: 63
links:
- type: describes
  to: hst--type-cloud-service
---
Lower case letters, digits and hyphens, starting with a letter, 63 characters at most. The first part is the `short-name` of the design node the service realises, then the environment's `code` and what the resource is for: `db` for a database, `svc` for compute, `q` for a queue. The region is set on the resource, not in its name.
