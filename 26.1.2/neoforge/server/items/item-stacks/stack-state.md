---
title: Store block state properties
topic_id: core.server.stack-state
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-state.example
section: Server scripts
related:
  - core.server.stack-lock
  - core.server.stack-potion
  - core.server.stack-custom-data
  - core.server.stack-rarity
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Item.of(item, properties)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:oak_stairs'` | The item ID or stack to use. |
| `properties` | `{ 'minecraft:block_state': { facing: 'east' } }` | The values to apply to this stack. |

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Item ID, component values.
	const stack = Item.of('minecraft:oak_stairs', {
		'minecraft:block_state': { facing: 'east' }
	})
	console.info('stack-state ' + stack.toItemString())
})
```

## What it does

Stores an east-facing block state on the stair item. The script does not place the stairs.

## Issues

> On KubeJS 26.1.2-8.0.8, calling `stack.setBlockStateProperties({ facing: 'east' })` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
