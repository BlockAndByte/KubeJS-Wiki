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

Use an isolated world. This runs on server load near (0, 80, 0) in the Overworld. Keep that chunk loaded.

## Syntax

`b.spawnFireworks(rockets)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `rockets` | `rockets` | Firework definitions to launch at the supplied coordinates. |

`l.spawnFireworks(x, y, z, rockets)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `x` | `0` | X coordinate. |
| `y` | `82` | Y coordinate. |
| `z` | `0` | Z coordinate. |
| `rockets` | `rockets` | Firework definitions to launch at the supplied coordinates. |

Create the settings with `Item.fireworks` and pass them to the block or level helper.

## Example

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

// Run the spawn check when the server loads.
ServerEvents.loaded(event => {
	// Select the Overworld.
	const l = event.server.overworld()
	// Choose X, Y and Z for the block.
	const b = l.getBlock(0, 80, 0)
	checking = true
	// Use flight 1 and a lifetime of 37.
	const rockets = Item.fireworks({ flight: 1, lifetime: 37 })
	b.spawnFireworks(rockets)
	// Supply X, Y, Z and the firework settings.
	l.spawnFireworks(0, 82, 0, rockets)
	checking = false
})
```

## What it does

Build the settings with `Item.fireworks({flight: 1, lifetime: 37})`. Both `block.spawnFireworks(settings)` and the level helper with coordinates spawned rocket entities with flight 1 and lifetime 37. The client level also accepted spawnFireworks. This call alone did not establish that a rocket appeared or replicated to other players.
