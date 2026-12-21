---
title: "Control pickup delay"
topic_id: core.server.item-delay
kind: guide
folders:
  - server_scripts
examples:
  - core.server.item-delay.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/item-delay.js`

## Syntax

`drop.setDefaultPickUpDelay()`

Compare the default, infinite and zero delays in `delays`. The example inspects an item entity without spawning it.

## Example

```javascript
// Control pickup delay.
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

On a dropped stick, `setDefaultPickUpDelay()` set the delay to 10 ticks, `setInfinitePickUpDelay()` set it to 32767 and `setNoPickUpDelay()` reset it to zero.
