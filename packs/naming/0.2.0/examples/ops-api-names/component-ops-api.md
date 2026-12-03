---
id: component-ops-api
type: component
title: Ops API
plane: dsn--design
fields:
  short-name: ops
  kind: service
  owner: Platform
  status: planned
links:
- type: satisfies
  to: requirement-list-jobs
- type: writes
  to: datastore-ops-db
- type: runs-in
  to: environment-production
- type: placed-in
  to: zone-private
- type: exposes
  to: interface-ops-api
---

Serves the list of jobs and their status to operations staff.
