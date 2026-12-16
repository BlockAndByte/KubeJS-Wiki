---
layout: wiki
title: "Set a shield base color"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stack = Item.of('minecraft:shield', {
		'minecraft:base_color': 'blue'
	})
	console.info('stack-base-color ' + stack.toItemString())
})
```

## What it does

Sets the shield’s base color to blue.

## Issues

> On the tested build, calling `stack.setBaseColor('blue')` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
