---
layout: wiki
title: "Run a script when the server unloads"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle ServerEvents.unloaded with the callback below.
ServerEvents.unloaded(event => console.info('Server unloading'))
```

## What it does

Writes a log entry when the server begins unloading.
