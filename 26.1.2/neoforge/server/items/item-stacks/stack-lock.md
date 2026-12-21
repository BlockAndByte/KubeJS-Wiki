---
title: Store a container lock
topic_id: core.server.stack-lock
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-lock.example
section: Server scripts
related:
  - core.server.stack-set-lore
  - core.server.stack-rarity
  - core.server.stack-potion
  - core.server.stack-state
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Supply the `lock` component with an `items` predicate inside the chest stack string.

## Example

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

> On KubeJS 26.1.2-8.0.8, calling `stack.setLockCode({ items: 'minecraft:diamond_hoe' })` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
