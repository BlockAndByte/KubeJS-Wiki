---
layout: wiki
title: "Handle an entity spawn"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Use `EntityEvents.spawned` with an entity type to handle spawns of that type.

```javascript
EntityEvents.spawned('minecraft:pig', event => {
    event.entity.addTag('kubejs_spawn_verified')
})
```

## What it does

Adds a command tag to spawned pigs. Cows are unaffected.
