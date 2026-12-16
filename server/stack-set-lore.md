---
layout: wiki
title: "Set item lore"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stack = Item.of('minecraft:diamond_hoe', {
		'minecraft:lore': [{ text: 'Garden' }]
	})
	console.info('stack-set-lore ' + stack.toItemString())
})
```

## What it does

Adds one line of lore reading `Garden`.

## Issues

> On the tested build, calling `stack.setLore([Text.of('Garden')])` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
