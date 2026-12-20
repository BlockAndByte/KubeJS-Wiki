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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/fireworks.js`

```javascript
// Spawn a firework.
let checking = false
// Pass the event filter and callback.
EntityEvents.spawned('minecraft:lightning_bolt', event => {
	if (checking) console.info('CORE1201 lightning ' + event.entity.type + ' END')
})
// Pass the event filter and callback.
EntityEvents.spawned('minecraft:firework_rocket', event => {
	if (checking)
		console.info(
			'CORE1201 rocket ' +
				event.entity.nbt.LifeTime +
				'/' +
				event.entity.nbt.FireworksItem.tag.Fireworks.Flight +
				' END'
		)
})
// Pass the event filter and callback.
EntityEvents.spawned('minecraft:item', event => {
	if (checking) console.info('CORE1201 pop ' + event.entity.item.id + ' END')
})
```

## What it does

Build the settings with `Item.fireworks({flight: 1, lifetime: 37})`. Both `block.spawnFireworks(settings)` and the level helper with coordinates spawned rocket entities with flight 1 and lifetime 37. The client level also accepted spawnFireworks. This call alone did not establish that a rocket appeared or replicated to other players.
