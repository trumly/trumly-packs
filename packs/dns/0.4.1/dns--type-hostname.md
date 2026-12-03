---
id: dns--type-hostname
type: type
title: hostname
fields:
  name: hostname
  plane: dns--naming
  description: A name that resolves to something, under a domain.
  shape: circle 2d
  fields:
  - name: kind
    kind: choice
    values:
    - site
    - app
    - api
    - mail
    - other
    required: true
  pack: dns@0.4.1
---

**Names:** `<name>.<environment code>.<domain>` (`api.dev.example.com`). Production drops the environment part (`api.example.com`). Each part is a DNS label: lower case, digits and `-`, 63 characters at most, and the whole name is at most 253. Guidance only: dropping the environment for production needs a condition, which templates don't have, and a hostname's title already is the name.
