---
title: "Spawn lightning"
topic_id: core.server.lightning
kind: guide
folders:
  - server_scripts
examples:
  - core.server.lightning.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/lightning.js`

```javascript
// Spawn lightning.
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

The level helper accepted coordinates and an effect-only flag, with or without a final null player argument. The block helper accepted no arguments, the flag alone or the flag with a null player. Each call produced one lightning entity. Damage was outside this check. Calling `block.spawnLightning()` damaged a nearby cow, as did passing `false` to the level helper. Passing `true` made the strike visual only. Both helpers recorded the supplied player as the cause.
