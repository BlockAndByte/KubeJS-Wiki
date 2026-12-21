---
title: "Disable age-based item despawning"
topic_id: core.server.item-unlimited
kind: guide
folders:
  - server_scripts
examples:
  - core.server.item-unlimited.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/item-unlimited.js`

## Syntax

`drop.setNoDespawn()`

Read the last value in `life` for the stored age. The example inspects an item entity without spawning it.

## Example

```javascript
// Disable age-based item despawning.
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

Calling `drop.setNoDespawn()` set the dropped item's Age field to -32768.
