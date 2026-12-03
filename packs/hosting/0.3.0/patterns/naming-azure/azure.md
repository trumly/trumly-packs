---
id: azure
type: name-pattern
title: Azure resources
plane: hst--names
fields:
  scope: Azure resources that allow hyphens (database servers, clusters, subnets)
  pattern: '<kind>-{title}-{runs-in/code}-{runs-in/in-region/short}'
  example: psql-app-prd-uks
  case: kebab
  max-length: 63
links:
- type: describes
  to: dm--type-data-db-server
- type: describes
  to: k8s--type-cluster
- type: describes
  to: hst--type-network-zone
---
The kind comes first and is fixed for each type: `psql` for a PostgreSQL server (data-model pack), `aks` for a Kubernetes cluster (kubernetes pack), `snet` for a subnet, one per network zone. The node's title carries the free part: the short name of the system the resource serves (`app`). The environment part is the environment's `code` and the region part is the Azure region's `short` (`uks` for UK South); the paths to them differ for some of the types it describes. Microsoft's order ends with a three-digit instance counter; where you run several, add it to the title, which puts it before the environment. Storage accounts and container registries have their own pattern, Azure storage and registries.
