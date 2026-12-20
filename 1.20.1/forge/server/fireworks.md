---
title: "Spawn a firework"
topic_id: core.server.fireworks
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fireworks.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/fireworks.js`

```javascript
// Spawn a firework.
let checking = false
// The first argument selects the entity type. The function handles matching events.
EntityEvents.spawned('minecraft:lightning_bolt', event => {
	if (checking) console.info('lightning ' + event.entity.type)
})
// The first argument selects the entity type. The function handles matching events.
EntityEvents.spawned('minecraft:firework_rocket', event => {
	if (checking)
		console.info(
			'rocket ' +
				event.entity.nbt.LifeTime +
				'/' +
				event.entity.nbt.FireworksItem.tag.Fireworks.Flight
		)
})
// The first argument selects the entity type. The function handles matching events.
EntityEvents.spawned('minecraft:item', event => {
	if (checking) console.info('pop ' + event.entity.item.id)
})
```

## What it does

Build the settings with `Item.fireworks({flight: 1, lifetime: 37})`. Both `block.spawnFireworks(settings)` and the level helper with coordinates spawned rocket entities with flight 1 and lifetime 37. The client level also accepted spawnFireworks. This call alone did not establish that a rocket appeared or replicated to other players.
