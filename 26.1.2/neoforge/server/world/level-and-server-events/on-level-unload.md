---
title: Run a script when a level unloads
topic_id: core.server.on-level-unload
kind: guide
folders:
  - server_scripts
examples:
  - core.server.on-level-unload.example
section: Server scripts
related:
  - core.server.on-level-load
  - core.server.on-level-save
  - core.server.on-server-unload
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`LevelEvents.unloaded(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:overworld'` | Dimension whose events should reach this listener. |
| `callback` | `event => { … }` | Runs when `LevelEvents.unloaded` fires. |

## Example

```javascript
// Handle LevelEvents.unloaded with the callback below.
// Dimension, event handler.
LevelEvents.unloaded('minecraft:overworld', event => console.info('Overworld unloaded'))
```

## What it does

Writes a log entry when the Overworld unloads. The isolated server emitted the entry during shutdown.
