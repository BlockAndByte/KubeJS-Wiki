---
layout: wiki
title: "Run a script when a level loads"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
LevelEvents.loaded('minecraft:overworld', event => {
	// Level using the values below.
	event.level.server.persistentData.putBoolean('audit_overworld_loaded', true)
})
```

## What it does

Writes a server persistent-data marker when the Overworld loads.
