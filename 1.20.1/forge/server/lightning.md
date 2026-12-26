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

Use an isolated world. This runs on server load near (0, 80, 0) in the Overworld. Keep that chunk loaded.

## Syntax

`b.spawnLightning(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `enabled` | `true` | Requests a visual-only lightning strike when true. |

`l.spawnLightning(x, y, z, visualOnly)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `x` | `0` | X coordinate. |
| `y` | `81` | Y coordinate. |
| `z` | `0` | Z coordinate. |
| `visualOnly` | `true` | When true, requests a lightning flash without normal strike effects. |

Passing true requests a visual strike. The example uses the block form and the level form with explicit coordinates.

## Example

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

// Run the spawn check when the server loads.
ServerEvents.loaded(event => {
	// Select the Overworld.
	const l = event.server.overworld()
	// Choose X, Y and Z for the block.
	const b = l.getBlock(0, 80, 0)
	checking = true
	b.spawnLightning(true)
	// Supply X, Y, Z and the visual-only flag.
	l.spawnLightning(0, 81, 0, true)
	checking = false
})
```

## What it does

The level helper accepted coordinates and an effect-only flag, with or without a final null player argument. The block helper accepted no arguments, the flag alone or the flag with a null player. Each call produced one lightning entity. Damage was outside this check. Calling `block.spawnLightning()` damaged a nearby cow, as did passing `false` to the level helper. Passing `true` made the strike visual only. Both helpers recorded the supplied player as the cause.
