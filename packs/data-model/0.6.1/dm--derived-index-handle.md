---
id: dm--derived-index-handle
type: derived
title: Index handle
fields:
  name: index-handle
  field-name: handle
  description: An index is named ix, its table and the column it covers.
  template: 'ix_{data-indexes/^data-contains/title}_{data-indexes/title}'
  applies_to:
    type: data-index
  enabled: true
  pack: data-model@0.6.1
---
`ix_job_event_job_id`. The `ix` is written into the template, so the handle needs only the index's table and column.
