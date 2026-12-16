---
layout: wiki
title: "Record an event after an explosion"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle LevelEvents.afterExplosion with the callback below.
LevelEvents.afterExplosion('minecraft:overworld', event => {
	// Level using the values below.
	event.level.server.persistentData.putBoolean('queue_loot_explosion_after', true)
})
```

## What it does

Sets a persistent server flag when the after-explosion event runs in the Overworld. The flag stays true until changed.
