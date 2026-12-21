---
title: Set a shield base color
topic_id: core.server.stack-base-color
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-base-color.example
section: Server scripts
related:
  - core.server.stack-custom-name
  - core.server.stack-entity-data
  - core.server.stack-loot-table
  - core.server.stack-rocket
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Item.of(item, properties)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:shield'` | The item ID or stack to use. |
| `properties` | `{ 'minecraft:base_color': 'blue' }` | The values to apply to this stack. |

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Item ID, component values.
	const stack = Item.of('minecraft:shield', {
		'minecraft:base_color': 'blue'
	})
	console.info('stack-base-color ' + stack.toItemString())
})
```

## What it does

Sets the shield’s base color to blue.

## Issues

> On KubeJS 26.1.2-8.0.8, calling `stack.setBaseColor('blue')` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
