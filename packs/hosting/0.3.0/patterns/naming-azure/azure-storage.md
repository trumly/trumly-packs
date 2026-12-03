---
id: azure-storage
type: name-pattern
parent: azure
title: Azure storage and registries
plane: hst--names
fields:
  scope: Azure resources whose names allow only lower-case letters and digits (storage accounts, container registries)
  pattern: 'cr{title}{runs-in/code}{runs-in/in-region/short}'
  example: crapprduks
  case: lower
  max-length: 24
links:
- type: describes
  to: ctr--type-registry
---
The kind is `cr` for a container registry and `st` for a storage account. Storage accounts and container registries reject hyphens and must be globally unique, so the same parts run together with no separator. Storage accounts cap at 24 characters, so keep the title's workload part to four letters or fewer. Where a resource has its own pattern, that one wins.
