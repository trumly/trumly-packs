---
id: hst--type-cloud-service
type: type
title: cloud-service
fields:
  name: cloud-service
  plane: hst--hosting
  description: 'Use for one product from a provider that realises part of the design: a managed database,
    a container platform, a queue or an object store. Link it to the design node it realises with details.'
  shape: hexagon 2d
  fields:
  - name: service
    kind: text
    label: Product name
    required: true
  - name: kind
    kind: choice
    required: true
    values:
    - compute
    - database
    - storage
    - queue
    - network
    - identity
    - observability
    - other
  pack: hosting@0.3.1
---
**Ask:** Which product from the provider realises this datastore, queue or component? Which region does it run in?

Say what the product is (for example RDS for PostgreSQL), put it in the provider with `runs-in` and in its region with `in-region`. Link it to the design node it realises with `details`, so removing this pack leaves the design intact. Vendor tuning (instance sizes, settings) belongs in an infrastructure repository, not here.

**Watch:** a service that realises nothing in the design, or one in no region when data residency matters.

**Names:** the AWS naming pattern calculates a `handle` for database, compute and queue services. Azure is guidance only. Follow Microsoft's order, kind-workload-environment-region, with a kind code first: `psql` for a PostgreSQL server, `aks` for a Kubernetes cluster, `snet` for a subnet (one per network zone), `cr` for a container registry and `st` for a storage account. The environment part is the environment's `code` and the region part is the region's `short` (`uks` for UK South). Microsoft's order ends with a three-digit instance counter; where you run several, add it to the title. Storage accounts and container registries reject hyphens and must be globally unique, so run the parts together (`crapprduks`); storage accounts cap at 24 characters, so keep the workload part to four letters or fewer.
