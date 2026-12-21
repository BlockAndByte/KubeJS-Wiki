---
title: Set the incubator catalyst count
topic_id: addon.productivebeesjs.productivebees-incubate-sword
kind: guide
addon_id: productivebeesjs
folders:
  - server_scripts
examples:
  - addon.productivebeesjs.productivebees-incubate-sword.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Adapt the cobblestone and stick sword recipe for the incubator. This adds a custom machine recipe.

## Syntax

`incubation(result, input, catalyst, ticks)` requests 50 ticks. `.catalystCount(2)` requires two cobblestone and `.energy(17)` sets the energy cost per tick.

## Example

```javascript
// Adapt the cobblestone and stick sword recipe for the incubator.
ServerEvents.recipes(event => {
	// Add a separate machine recipe and keep the crafting recipe.
	// Result, input, catalyst, processing time.
	event.recipes.productivebees.incubation(
		'minecraft:stone_sword',
		'minecraft:stick',
		'minecraft:cobblestone',
		50
	).catalystCount(2).energy(17).id('kubejs:incubate_sword')
})
```

## What it does

Place one stick in the input slot and two cobblestone in the catalyst slot. With only one cobblestone, the powered incubator waited. With two, it consumed the stick and both cobblestone and produced one stone sword. The recipe requests 17 FE per tick.

## Issues

> JEI listed one cobblestone in the catalyst slot. The incubator required and consumed two. Use the count in the script when loading the machine.
