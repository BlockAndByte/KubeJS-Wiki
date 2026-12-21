---
title: Count chorus fruit status effect groups
topic_id: core.server.food-traits-chorus
kind: guide
folders:
  - server_scripts
examples:
  - core.server.food-traits-chorus.example
section: Server scripts
related:
  - core.server.food-traits-empty
  - core.server.food-traits-speed
  - core.server.food-traits-remove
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
		'food-traits-chorus ' + new Food(Item.of('minecraft:chorus_fruit')).effects.size()
	)
})
```

## What it does

The builder reports zero status effect groups. This count does not describe other consumption actions such as teleportation.
