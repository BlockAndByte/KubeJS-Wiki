---
title: "Read an ingredient from JSON"
topic_id: core.server.ingredient-from-json
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-from-json.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/ingredient-from-json.js`

```javascript
// Read an ingredient from JSON.
ServerEvents.loaded(event => {
	const Ingredients = Java.loadClass('dev.latvian.mods.kubejs.item.ingredient.IngredientJS')
	const Stacks = Java.loadClass('dev.latvian.mods.kubejs.item.ItemStackJS')
	const Json = Java.loadClass('com.google.gson.JsonParser')
	const one = Ingredients.ofJson(Json.parseString('"minecraft:stick"'))
	const either = Ingredients.ofJson(
		Json.parseString('[{"item":"minecraft:diamond"},{"item":"minecraft:coal"}]')
	)
	const empty = Ingredients.ofJson(Json.parseString('[]'))
	const output = Stacks.resultFromRecipeJson(
		Json.parseString('{"item":"minecraft:birch_planks","count":4}')
	)
	console.info(
		'CORE1201 inputs ' +
			[
				one.test(Item.of('minecraft:stick')),
				either.test(Item.of('minecraft:coal')),
				either.test(Item.of('minecraft:diamond')),
				either.test(Item.of('minecraft:stick')),
				empty.isEmpty()
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 output ' +
			[output.id, output.count, Stacks.toItemString(output)].join('/') +
			' END'
	)
})
```

## What it does

Load `dev.latvian.mods.kubejs.item.ingredient.IngredientJS` with `Java.loadClass()` to call `ofJson()` on a Gson element. A string selected one item. An array of coal and diamond item objects matched either but rejected a stick. An empty array produced an empty ingredient. The global `Ingredient` lacks this method.
