---
layout: wiki
title: "Store a swiftness potion"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stack = Item.of('minecraft:potion', {
		'minecraft:potion_contents': { potion: 'minecraft:swiftness' }
	})
	console.info('stack-potion ' + stack.toItemString())
})
```

## What it does

Sets the potion ID to `minecraft:swiftness`.

## Issues

> On the tested build, calling `stack.setPotionId('minecraft:swiftness')` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
