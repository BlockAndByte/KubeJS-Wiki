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

```javascript
// Disable age-based item despawning.
ServerEvents.loaded(event => {
	const drop = event.server.overworld().createEntity('minecraft:item')
	drop.setItem(Item.of('minecraft:stick'))
	drop.setLifespan(900)
	drop.setTicksUntilDespawn(150)
	const left = drop.getTicksUntilDespawn()
	drop.setDefaultPickUpDelay()
	const def = drop.nbt.PickupDelay
	drop.setInfinitePickUpDelay()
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
