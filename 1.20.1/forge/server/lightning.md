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

`kubejs/server_scripts/lightning.js`

```javascript
// Spawn lightning.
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

The level helper accepted coordinates and an effect-only flag, with or without a final null player argument. The block helper accepted no arguments, the flag alone or the flag with a null player. Each call produced one lightning entity. Damage was outside this check. Calling `block.spawnLightning()` damaged a nearby cow, as did passing `false` to the level helper. Passing `true` made the strike visual only. Both helpers recorded the supplied player as the cause.
