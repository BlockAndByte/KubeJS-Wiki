---
title: Read the fast eating time
topic_id: core.server.food-read-fast
kind: guide
folders:
  - server_scripts
examples:
  - core.server.food-read-fast.example
section: Server scripts
related:
  - core.server.food-traits-stew
  - core.server.food-traits-kelp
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
	console.info('food-read-fast ' + new Food().fastToEat().getEatSeconds())
})
```

## What it does

Calling `fastToEat()` sets the builder’s eating time to about 0.8 seconds. The log shows the full floating-point value.
