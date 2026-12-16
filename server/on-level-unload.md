---
layout: wiki
title: "Run a script when a level unloads"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle LevelEvents.unloaded with the callback below.
LevelEvents.unloaded('minecraft:overworld', event => console.info('Overworld unloaded'))
```

## What it does

Writes a log entry when the Overworld unloads. The isolated server emitted the entry during shutdown.
