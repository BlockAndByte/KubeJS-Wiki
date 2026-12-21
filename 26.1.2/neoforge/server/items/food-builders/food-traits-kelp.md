---
title: Read the eating time for dried kelp
topic_id: core.server.food-traits-kelp
kind: guide
folders:
  - server_scripts
examples:
  - core.server.food-traits-kelp.example
section: Server scripts
related:
  - core.server.food-traits-milk
  - core.server.food-traits-stew
  - core.server.food-read-fast
  - core.server.food-traits-potato
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`getEatSeconds()` reads the configured eating time in seconds. This check inspects the builder without consuming the item.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the FoodBuilder Java class.
	const Food = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder')
	console.info('food-traits-kelp ' + new Food(Item.of('minecraft:dried_kelp')).getEatSeconds())
})
```

## What it does

The configured eating time is about 0.8 seconds. Compare the [apple’s time](food-read-apple.md).
