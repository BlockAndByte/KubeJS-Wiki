---
title: "Set the lifetime of a dropped item"
topic_id: core.server.item-lifespan
kind: guide
folders:
  - server_scripts
examples:
  - core.server.item-lifespan.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/item-lifespan.js`

## Syntax

`drop.setTicksUntilDespawn(ticks)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ticks` | `150` | Number of ticks remaining before the entity disappears. |

Read the remaining time before disabling despawn. The example inspects an item entity without spawning it.

## Example

```javascript
// Set the lifetime of a dropped item.
ServerEvents.loaded(event => {
	// Create an item entity without adding it to the world.
	const drop = event.server.overworld().createEntity('minecraft:item')
	drop.setItem(Item.of('minecraft:stick'))
	drop.setLifespan(900)
	drop.setTicksUntilDespawn(150)
	// Read the remaining time.
	const left = drop.getTicksUntilDespawn()
	drop.setDefaultPickUpDelay()
	// Record the default pickup delay.
	const def = drop.nbt.PickupDelay
	drop.setInfinitePickUpDelay()
	// Record the infinite pickup delay.
	const inf = drop.nbt.PickupDelay
	drop.setNoPickUpDelay()
	drop.setNoDespawn()
	console.info(
		'life ' + [drop.getLifespan(), left, drop.nbt.Age].join('/')
	)
	console.info('delays ' + [def, inf, drop.nbt.PickupDelay].join('/'))
})
```

## What it does

Calling `drop.setLifespan(900)` set a 900-tick lifetime. After `drop.setTicksUntilDespawn(150)`, the remaining time read back as 150 ticks.
