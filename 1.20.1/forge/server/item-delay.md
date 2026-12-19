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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/item-delay.js`

```javascript
// Control pickup delay.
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

On a dropped stick, `setDefaultPickUpDelay()` set the delay to 10 ticks, `setInfinitePickUpDelay()` set it to 32767 and `setNoPickUpDelay()` reset it to zero.
