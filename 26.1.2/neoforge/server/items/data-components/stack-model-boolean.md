---
title: Store boolean model data
topic_id: core.server.stack-model-boolean
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-model-boolean.example
section: Server scripts
related:
  - core.server.stack-model-color
  - core.server.stack-model-float
  - core.server.stack-model-string
  - core.server.stack-components
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Item ID, component values.
	const stack = Item.of('minecraft:diamond_hoe', {
		'minecraft:custom_model_data': { flags: [true] }
	})
	console.info('stack-model-boolean ' + stack.toItemString())
})
```

## What it does

Populates `flags` with `true` in the custom model data. The log checks the stored value only.

## Issues

> On KubeJS 26.1.2-8.0.8, calling `stack.setCustomModelData('boolean', [true])` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
