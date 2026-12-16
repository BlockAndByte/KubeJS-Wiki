---
layout: wiki
title: "Set a custom name"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stack = Item.of('minecraft:diamond_hoe', {
		'minecraft:custom_name': { text: 'Harvest' }
	})
	console.info('stack-custom-name ' + stack.toItemString())
})
```

## What it does

Names the hoe `Harvest`.

## Issues

> On the tested build, calling `stack.setCustomName(Text.of('Harvest'))` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
