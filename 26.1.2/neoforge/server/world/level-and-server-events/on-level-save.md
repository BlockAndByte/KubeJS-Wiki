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

```javascript
// Handle LevelEvents.saved with the callback below.
// Dimension, event handler.
LevelEvents.saved('minecraft:overworld', event => console.info('Overworld saved'))
```

## What it does

Writes a log entry when the Overworld saves. The isolated server emitted the entry during shutdown.
