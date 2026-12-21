---
title: Store color model data
topic_id: core.server.stack-model-color
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-model-color.example
section: Server scripts
related:
  - core.server.stack-model-boolean
  - core.server.stack-model-float
  - core.server.stack-model-string
  - core.server.stack-components
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Item.of(item, properties)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:diamond_hoe'` | The item ID or stack to use. |
| `properties` | `{ 'minecraft:custom_model_data': { colors: [16711680] } }` | The values to apply to this stack. |

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Item ID, component values.
	const stack = Item.of('minecraft:diamond_hoe', {
		'minecraft:custom_model_data': { colors: [16711680] }
	})
	console.info('stack-model-color ' + stack.toItemString())
})
```

## What it does

Populates `colors` with `16711680` (red) in the custom model data. The log checks the stored value only.

## Issues

> On KubeJS 26.1.2-8.0.8, calling `stack.setCustomModelData('color', [16711680])` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
