---
layout: wiki
title: "Handle an entity spawn"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Use `EntityEvents.spawned` with an entity type to handle spawns of that type.

```javascript
// Handle EntityEvents.spawned with the callback below.
EntityEvents.spawned('minecraft:pig', event => {
	// Entity using the values below.
	event.entity.addTag('kubejs_spawn_verified')
})
```

## What it does

Adds a command tag to spawned pigs. Cows are unaffected.
