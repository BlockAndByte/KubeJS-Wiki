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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/parse-ingredient-actions.js`

```javascript
// Read crafting actions from JSON.
ServerEvents.loaded(event => {
	const A = Java.loadClass(
		'dev.latvian.mods.kubejs.recipe.ingredientaction.IngredientAction'
	)
	const F = Java.loadClass(
		'dev.latvian.mods.kubejs.recipe.ingredientaction.IngredientActionFilter'
	)
	const input = JsonIO.parseRaw(
		'[{"type":"keep","filter_index":2,"filter_ingredient":{"item":"minecraft:stick"}},{"type":"damage","damage":3},{"type":"replace","item":{"item":"minecraft:diamond_hoe"}},{"type":"consume"},{"type":"custom","id":"save"},{"type":"unknown"}]'
	)
	const actions = A.parseList(input)
	const filter = F.filterOf({ index: 2, item: 'minecraft:stick' })
	const cloned = new F()
	cloned.copyFrom(filter)
	const direct = new F()
	direct.copyFrom({ index: 2, item: 'minecraft:stick' })
	const stick = Item.of('minecraft:stick')
	const coal = Item.of('minecraft:coal')
	console.info(
		'CORE1201 copy ' +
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
			].join('/') +
			' END'
	)
	const serialized = actions.get(0).toJson()
	console.info(
		'CORE1201 filters ' +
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
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 parse ' +
			[
				actions.size(),
				serialized.get('filter_index').asInt,
				// Read crafting actions from JSON.
				actions.get(0).checkFilter(2, stick),
				// Read crafting actions from JSON.
				actions.get(0).checkFilter(2, coal),
				A.parseList(JsonIO.parseRaw('{}')).size()
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 write ' +
			[
				actions.get(1).toJson().get('damage').asInt,
				actions.get(2).getType(),
				actions.get(3).getType(),
				actions.get(4).toJson().get('id').asString
			].join('/') +
			' END'
	)
})
```

## What it does

The Java helper `IngredientAction.parseList` read keep, damage, replace, consume and custom actions from a JSON array. It skipped an unknown action and returned an empty list for an object. The keep action retained its slot and ingredient checks. For a damage action, `toJson()` included the action type, slot index, bow filter and damage. The parser read that object back as one action. `toJson(existingObject)` only wrote the damage and preserved unrelated fields. Without the type, the parser skipped that object.
