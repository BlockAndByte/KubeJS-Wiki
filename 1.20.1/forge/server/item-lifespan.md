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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/item-lifespan.js`

```javascript
// Set the lifetime of a dropped item.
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
		'CORE1201 life ' + [drop.getLifespan(), left, drop.nbt.Age].join('/') + ' END'
	)
	console.info('CORE1201 delays ' + [def, inf, drop.nbt.PickupDelay].join('/') + ' END')
})
```

## What it does

Calling `drop.setLifespan(900)` set a 900-tick lifetime. After `drop.setTicksUntilDespawn(150)`, the remaining time read back as 150 ticks.
