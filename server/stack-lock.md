---
layout: wiki
title: "Store a container lock"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stack = Item.of('minecraft:chest[lock={ items: "minecraft:diamond_hoe" }]')
	console.info('stack-lock ' + stack.toItemString())
})
```

## What it does

Stores a lock predicate matching a diamond hoe on the chest item. This example does not place or open the chest.

## Issues

> On the tested build, calling `stack.setLockCode({ items: 'minecraft:diamond_hoe' })` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
