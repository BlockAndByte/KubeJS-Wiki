---
title: "Read crafting actions from JSON"
topic_id: core.server.parse-ingredient-actions
kind: guide
folders:
  - server_scripts
examples:
  - core.server.parse-ingredient-actions.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/parse-ingredient-actions.js`

## Syntax

`A.parseList(input)`

Pass the parsed JSON array. The `parse` line starts with the number of recognized actions.

## Example

```javascript
// Read crafting actions from JSON.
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
				// Read crafting actions from JSON.
				filter.checkFilter(3, stick),
				cloned.filterIndex,
				cloned.filterIngredient == null,
				direct.filterIndex,
				// Read crafting actions from JSON.
				direct.checkFilter(2, stick),
				// Read crafting actions from JSON.
				direct.checkFilter(3, stick),
				// Read crafting actions from JSON.
				direct.checkFilter(2, coal)
			].join('/')
	)
	// Read the first action back as JSON.
	const serialized = actions.get(0).toJson()
	console.info(
		'filters ' +
			[
				// Read crafting actions from JSON.
				cloned.checkFilter(2, stick),
				// Read crafting actions from JSON.
				cloned.checkFilter(3, stick),
				// Read crafting actions from JSON.
				cloned.checkFilter(2, coal),
				// Read crafting actions from JSON.
				F.filterOf(2).checkFilter(2, coal),
				// Read crafting actions from JSON.
				F.filterOf('minecraft:stick').checkFilter(0, stick)
			].join('/')
	)
	console.info(
		'parse ' +
			[
				actions.size(),
				serialized.get('filter_index').asInt,
				// Read crafting actions from JSON.
				actions.get(0).checkFilter(2, stick),
				// Read crafting actions from JSON.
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

The parser read keep, damage, replace, consume and custom actions. It skipped the unknown action and returned an empty list for an object. The keep action retained the slot and item restrictions.
