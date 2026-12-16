---
layout: wiki
title: "Override the enchantment glint"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stack = Item.of('minecraft:diamond_hoe', {
		'minecraft:enchantment_glint_override': true
	})
	console.info('stack-glint ' + stack.toItemString())
})
```

## What it does

Sets the glint override to `true` without adding enchantments.

## Issues

> On the tested build, calling `stack.setGlintOverride(true)` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
