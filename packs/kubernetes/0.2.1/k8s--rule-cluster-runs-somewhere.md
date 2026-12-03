---
id: k8s--rule-cluster-runs-somewhere
type: rule
title: Clusters name their provider
fields:
  name: Clusters name their provider
  statement: Every cluster says what provides it
  severity: warn
  applies_to:
    type: cluster
  check:
    any_of:
    - require_link:
        type: runs-in
        node_type: cloud-service
        min: 1
        max: 1
    - require_link:
        type: runs-in
        node_type: host
        min: 1
        max: 1
  pack: kubernetes@0.2.1
---
**Why:** this ties the cluster to where it physically lives, so cost, region and ownership can be traced.

**Fix:** add a `runs-in` link to the managed Kubernetes cloud service (with the hosting pack), or to a host for a self-built cluster. A link to an environment does not count: keep it, and add the one to what provides the cluster.
