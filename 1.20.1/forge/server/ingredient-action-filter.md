---
title: "Filter a crafting action by slot and item"
topic_id: core.server.ingredient-action-filter
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-action-filter.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/ingredient-action-filter.js`

## Syntax

`F.filterOf({ index: 2, item: 'minecraft:stick' })`

The zero-based slot and the item must both match. The `copy` and `filters` lines compare two ways to copy the restrictions.

## Example

```javascript
// Filter a crafting action by slot and item.
ServerEvents.loaded(event => {
	// Load the ingredient action parser.
	const A = Java.loadClass(
		'dev.latvian.mods.kubejs.recipe.ingredientaction.IngredientAction'
	)
	// Load the slot and item filter class.
	const F = Java.loadClass(
		'dev.latvian.mods.kubejs.recipe.ingredientaction.IngredientActionFilter'
	)
	// Include five recognized actions and one unknown type.
	const input = JsonIO.parseRaw(
		'[{"type":"keep","filter_index":2,"filter_ingredient":{"item":"minecraft:stick"}},{"type":"damage","damage":3},{"type":"replace","item":{"item":"minecraft:diamond_hoe"}},{"type":"consume"},{"type":"custom","id":"save"},{"type":"unknown"}]'
	)
	// Parse the recognized actions.
	const actions = A.parseList(input)
	// Require both a stick and slot two.
	const filter = F.filterOf({ index: 2, item: 'minecraft:stick' })
	// Create a destination for a filter-to-filter copy.
	const cloned = new F()
	cloned.copyFrom(filter)
	// Compare copying from the original object.
	const direct = new F()
	direct.copyFrom({ index: 2, item: 'minecraft:stick' })
	// Use a stick to check the item match.
	const stick = Item.of('minecraft:stick')
	// Use coal to check rejection.
	const coal = Item.of('minecraft:coal')
	console.info(
		'copy ' +
			[
				filter.filterIndex,
				// Filter a crafting action by slot and item.
				filter.checkFilter(3, stick),
				cloned.filterIndex,
				cloned.filterIngredient == null,
				direct.filterIndex,
				// Filter a crafting action by slot and item.
				direct.checkFilter(2, stick),
				// Filter a crafting action by slot and item.
				direct.checkFilter(3, stick),
				// Filter a crafting action by slot and item.
				direct.checkFilter(2, coal)
			].join('/')
	)
	// Read the first action back as JSON.
	const serialized = actions.get(0).toJson()
	console.info(
		'filters ' +
			[
				// Filter a crafting action by slot and item.
				cloned.checkFilter(2, stick),
				// Filter a crafting action by slot and item.
				cloned.checkFilter(3, stick),
				// Filter a crafting action by slot and item.
				cloned.checkFilter(2, coal),
				// Filter a crafting action by slot and item.
				F.filterOf(2).checkFilter(2, coal),
				// Filter a crafting action by slot and item.
				F.filterOf('minecraft:stick').checkFilter(0, stick)
			].join('/')
	)
	console.info(
		'parse ' +
			[
				actions.size(),
				serialized.get('filter_index').asInt,
				// Filter a crafting action by slot and item.
				actions.get(0).checkFilter(2, stick),
				// Filter a crafting action by slot and item.
				actions.get(0).checkFilter(2, coal),
				A.parseList(JsonIO.parseRaw('{}')).size()
			].join('/')
	)
	console.info(
		'write ' +
			[
				actions.get(1).toJson().get('damage').asInt,
				actions.get(2).getType(),
				actions.get(3).getType(),
				actions.get(4).toJson().get('id').asString
			].join('/')
	)
})
```

## What it does

The Java helper `IngredientActionFilter.filterOf({index: 2, item: "minecraft:stick"})` requires both a stick and slot 2. A number alone checks the slot and an item ID alone checks the item.

## Issues

> Passing an existing filter to `copyFrom` cleared both restrictions. Pass the original plain object to preserve them.
