---
title: "Deal damage to an entity"
topic_id: core.server.damage-entity
kind: guide
folders:
  - server_scripts
examples:
  - core.server.damage-entity.example1
---

Save this in `kubejs/server_scripts/damage-entity.js`. Start the server.

```javascript
// Apply four points of damage when a creeper spawns.
EntityEvents.spawned('minecraft:creeper', event => {
	event.entity.attack(4)
})
```

## What it does

A newly spawned creeper went from 20 health to 16. The zombie kept all 20 health points. The amount is in health points, so four points equal two hearts. In a separate check, eight damage left a pig at two health, destroyed a dropped stick and emptied an item frame holding a stick. With the player in survival, a server-side attack removed one health point. A client-side attack left health unchanged. Calling spawn on the connected player left one player with the original UUID.
