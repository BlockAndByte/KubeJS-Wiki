---
title: Count golden apple effect groups
topic_id: core.server.food-traits-gold
kind: guide
folders:
  - server_scripts
examples:
  - core.server.food-traits-gold.example
section: Server scripts
related:
  - core.server.food-traits-remove
  - core.server.food-traits-count
  - core.server.food-traits-remaining
  - core.server.food-traits-reset
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Read `effects.size()` for the number of status effect groups.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the FoodBuilder Java class.
	const Food = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder')
	console.info(
		'food-traits-gold ' + new Food(Item.of('minecraft:golden_apple')).effects.size()
	)
})
```

## What it does

The golden apple builder contains one group of status effects. That group holds [two effects](food-traits-count.md).
