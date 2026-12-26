---
title: Run a script when the server unloads
topic_id: core.server.on-server-unload
kind: guide
folders:
  - server_scripts
examples:
  - core.server.on-server-unload.example
section: Server scripts
related:
  - core.server.on-level-save
  - core.server.on-level-unload
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.unloaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.unloaded` fires. |

## Example

```javascript
// Handle ServerEvents.unloaded with the callback below.
ServerEvents.unloaded(event => console.info('Server unloading'))
```

## What it does

Writes a log entry when the server begins unloading.
