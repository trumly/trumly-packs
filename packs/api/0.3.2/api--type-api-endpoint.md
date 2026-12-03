---
id: api--type-api-endpoint
type: type
title: api-endpoint
fields:
  name: api-endpoint
  plane: api--surface
  description: One operation a caller can make.
  shape: hexagon
  label: endpoint
  fields:
  - name: method
    kind: choice
    values:
    - GET
    - POST
    - PUT
    - PATCH
    - DELETE
    required: true
  - name: path
    kind: text
    required: true
  - name: public
    kind: boolean
  - name: idempotent
    kind: boolean
  - name: status
    kind: choice
    values:
    - proposed
    - built
    - deprecated
  pack: api@0.3.2
---

**Names:** a path is `/v<major>/<resources>`, with the resource in the plural and in kebab case (`/v1/work-orders`). A single item adds its id (`/v1/work-orders/:id`); nest at most one level (`/v1/work-orders/:id/notes`). Actions that are not create, read, update or delete go last as a verb (`/v1/work-orders/:id/close`). Guidance only: the endpoint's `path` field is the path.
