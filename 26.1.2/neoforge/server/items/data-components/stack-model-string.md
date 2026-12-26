---
title: Store string model data
topic_id: core.server.stack-model-string
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-model-string.example
section: Server scripts
related:
  - core.server.stack-model-float
  - core.server.stack-model-color
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`stack.toItemString()`

Runs when the server finishes loading.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Item ID, component values.
	const stack = Item.of('minecraft:diamond_hoe', {
		'minecraft:custom_model_data': { strings: ['harvest'] }
	})
	console.info('stack-model-string ' + stack.toItemString())
})
```

## What it does

Populates `strings` with `harvest` in the custom model data. The log checks the stored value only.

## Issues

> On KubeJS 26.1.2-8.0.8, calling `stack.setCustomModelData('string', ['harvest'])` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
