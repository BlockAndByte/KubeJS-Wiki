---
title: Set entity data on a spawn egg
topic_id: core.server.stack-entity-data
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-entity-data.example
section: Server scripts
related:
  - core.server.stack-base-color
  - core.server.stack-rocket
  - core.server.stack-damage
  - core.server.stack-custom-data
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Item.of(item, properties)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:pig_spawn_egg'` | The item ID or stack to use. |
| `properties` | `{ 'minecraft:entity_data': { id: 'minecraft:pig', Age: -100 } }` | The values to apply to this stack. |

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Item ID, component values.
	const stack = Item.of('minecraft:pig_spawn_egg', {
		'minecraft:entity_data': { id: 'minecraft:pig', Age: -100 }
	})
	console.info('stack-entity-data ' + stack.toItemString())
})
```

## What it does

Stores pig data with age `-100` on the spawn egg. This example only inspects the stack.

## Issues

> On KubeJS 26.1.2-8.0.8, calling `stack.setEntityData({ id: 'minecraft:pig', Age: -100 })` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
