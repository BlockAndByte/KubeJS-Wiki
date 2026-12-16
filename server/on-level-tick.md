---
layout: wiki
title: "Run a script on a level tick"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler on each matching game tick.
LevelEvents.tick('minecraft:overworld', event => {
	// Level using the values below.
	event.level.server.persistentData.putBoolean('audit_overworld_tick', true)
})
```

## What it does

Writes a server persistent-data marker when the Overworld ticks.
