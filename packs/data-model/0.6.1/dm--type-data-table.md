---
id: dm--type-data-table
type: type
title: data-table
fields:
  description: A physical table.
  fields: []
  label: table
  name: data-table
  plane: dm--physical
  shape: square 2d
  pack: data-model@0.6.1
---

**Names:** the title is the name, in snake case (`work_orders`). Choose singular or plural and keep to it across the model; the ops example uses singular (`job`). 63 characters is the PostgreSQL identifier limit; lower it for other engines.
