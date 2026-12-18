---
title: Record an event after an explosion
topic_id: core.server.after-explosion
kind: guide
folders:
  - server_scripts
examples:
  - core.server.after-explosion.example
section: Server scripts
related:
  - core.server.guide-access-level-level
  - core.server.before-explosion
  - core.server.on-level-tick
  - core.server.guide-access-level-server
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Handle LevelEvents.afterExplosion with the callback below.
// Dimension, event handler.
LevelEvents.afterExplosion('minecraft:overworld', event => {
	// Level using the values below.
	// Key, value.
	event.level.server.persistentData.putBoolean('queue_loot_explosion_after', true)
})
```

## What it does

Sets a persistent server flag when the after-explosion event runs in the Overworld. The flag stays true until changed.
