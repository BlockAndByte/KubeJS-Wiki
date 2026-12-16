---
layout: wiki
title: "Run a script when a level saves"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle LevelEvents.saved with the callback below.
LevelEvents.saved('minecraft:overworld', event => console.info('Overworld saved'))
```

## What it does

Writes a log entry when the Overworld saves. The isolated server emitted the entry during shutdown.
