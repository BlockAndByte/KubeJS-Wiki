---
layout: wiki
title: "Read and format a UUID"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  console.info('util-uuid ' + (UUID.toString(UUID.fromString('12345678-1234-1234-1234-123456789abc'))))
})
```

## What it does

Parses a hyphenated UUID and prints a compact 32-character value without hyphens.
