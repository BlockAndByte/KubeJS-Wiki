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

Use an isolated world. This runs on server load near (0, 80, 0) in the Overworld. Keep that chunk loaded.

## Syntax

`b.popItemFromFace(stack, face)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `Item.of('minecraft:stick')` | Item stack to use. |
| `face` | `'east'` | Side of the block where the item should appear. |

Drop the apple from the block and the stick from its east face.

## Example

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

// Run the spawn check when the server loads.
ServerEvents.loaded(event => {
	// Select the Overworld.
	const l = event.server.overworld()
	// Choose X, Y and Z for the block.
	const b = l.getBlock(0, 80, 0)
	checking = true
	b.popItem(Item.of('minecraft:apple'))
	// Drop a stick from the east face.
	b.popItemFromFace(Item.of('minecraft:stick'), 'east')
	checking = false
})
```

## What it does

The helper `block.popItem` spawned an apple stack. Calling `block.popItemFromFace` with a stick and `'east'` spawned a stick. Only the item identities were checked.
