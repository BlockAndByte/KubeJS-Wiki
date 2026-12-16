---
layout: wiki
title: "Record an event before an explosion"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle LevelEvents.beforeExplosion with the callback below.
LevelEvents.beforeExplosion('minecraft:overworld', event => {
	// Level using the values below.
	event.level.server.persistentData.putBoolean('queue_loot_explosion_before', true)
})
```

## What it does

Sets a persistent server flag when the before-explosion event runs in the Overworld. The flag stays true until changed.
