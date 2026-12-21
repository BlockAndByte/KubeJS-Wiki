---
title: Store float model data
topic_id: core.server.stack-model-float
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-model-float.example
section: Server scripts
related:
  - core.server.stack-model-color
  - core.server.stack-model-string
  - core.server.stack-model-boolean
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Item.of(item, properties)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:diamond_hoe'` | The item ID or stack to use. |
| `properties` | `{ 'minecraft:custom_model_data': { floats: [1.5] } }` | The values to apply to this stack. |

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Item ID, component values.
	const stack = Item.of('minecraft:diamond_hoe', {
		'minecraft:custom_model_data': { floats: [1.5] }
	})
	console.info('stack-model-float ' + stack.toItemString())
})
```

## What it does

Populates `floats` with `1.5` in the custom model data. The log checks the stored value only.

## Issues

> On KubeJS 26.1.2-8.0.8, calling `stack.setCustomModelData('float', [1.5])` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
