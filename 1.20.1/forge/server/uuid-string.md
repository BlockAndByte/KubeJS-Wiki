---
title: "Format and parse a UUID"
topic_id: core.server.uuid-string
kind: reference
folders:
  - server_scripts
---

Use `UUID.fromString(value)` for a hyphenated or compact UUID. Calling `UUID.toString(id)` produced 32 hexadecimal digits. Calling `id.toString()` preserved the hyphens.
