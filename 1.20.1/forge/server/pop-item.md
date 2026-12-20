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

`kubejs/server_scripts/pop-item.js`

```javascript
// Drop a stack from a block.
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

The helper `block.popItem` spawned an apple stack. Calling `block.popItemFromFace` with a stick and `'east'` spawned a stick. Only the item identities were checked.
