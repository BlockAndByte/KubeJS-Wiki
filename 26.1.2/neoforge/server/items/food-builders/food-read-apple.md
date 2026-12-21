---
title: Read an apple’s eating time
topic_id: core.server.food-read-apple
kind: guide
folders:
  - server_scripts
examples:
  - core.server.food-read-apple.example
section: Server scripts
related:
  - core.server.food-traits-duration
  - core.server.food-traits-probability
  - core.server.food-read-bowl
  - core.server.food-traits-honey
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
	console.info('food-read-apple ' + new Food(Item.of('minecraft:apple')).getEatSeconds())
})
```

## What it does

Creates a food builder from a vanilla apple. The server log shows a configured eating time of about 1.6 seconds.
