---
title: Record an event before an explosion
topic_id: core.server.before-explosion
kind: guide
folders:
  - server_scripts
examples:
  - core.server.before-explosion.example
section: Server scripts
related:
  - core.server.receive-player-data
  - core.server.after-explosion
  - core.server.on-level-tick
  - core.server.on-level-load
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
