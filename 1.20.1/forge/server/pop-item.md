---
title: "Drop a stack from a block"
topic_id: core.server.pop-item
kind: guide
folders:
  - server_scripts
examples:
  - core.server.pop-item.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/pop-item.js`

```javascript
// Drop a stack from a block.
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

The helper `block.popItem` spawned an apple stack. Calling `block.popItemFromFace` with a stick and `'east'` spawned a stick. Only the item identities were checked.
