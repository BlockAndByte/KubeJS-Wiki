---
layout: wiki
title: "Run a script on a level tick"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
LevelEvents.tick('minecraft:overworld', event => {
    event.level.server.persistentData.putBoolean('audit_overworld_tick', true)
})
```

## What it does

Writes a server persistent-data marker when the Overworld ticks.
