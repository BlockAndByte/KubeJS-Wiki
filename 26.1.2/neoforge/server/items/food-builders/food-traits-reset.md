---
title: Override a fast eating time
topic_id: core.server.food-traits-reset
kind: guide
folders:
  - server_scripts
examples:
  - core.server.food-traits-reset.example
section: Server scripts
related:
  - core.server.food-traits-gold
  - core.server.food-traits-remaining
  - core.server.food-read-seconds
  - core.server.food-traits-amplifier
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`getEatSeconds()` reads the configured eating time in seconds. The final `eatSeconds(3)` replaces the fast preset.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the FoodBuilder Java class.
	const Food = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder')
	console.info('food-traits-reset ' + new Food().fastToEat().eatSeconds(3).getEatSeconds())
})
```

## What it does

Calls `fastToEat()` first and then sets the duration to three seconds. The getter returns `3`.
