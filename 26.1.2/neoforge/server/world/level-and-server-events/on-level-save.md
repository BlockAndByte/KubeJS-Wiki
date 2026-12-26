---
title: Run a script when a level saves
topic_id: core.server.on-level-save
kind: guide
folders:
  - server_scripts
examples:
  - core.server.on-level-save.example
section: Server scripts
related:
  - core.server.on-level-tick
  - core.server.on-level-load
  - core.server.on-level-unload
  - core.server.on-server-unload
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`LevelEvents.saved(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:overworld'` | Dimension whose events should reach this listener. |
| `callback` | `event => { … }` | Runs when `LevelEvents.saved` fires. |

## Example

```javascript
// Handle LevelEvents.saved with the callback below.
// Dimension, event handler.
LevelEvents.saved('minecraft:overworld', event => console.info('Overworld saved'))
```

## What it does

Writes a log entry when the Overworld saves. The isolated server emitted the entry during shutdown.
