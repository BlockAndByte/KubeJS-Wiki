---
title: "Read a recipe result from JSON"
topic_id: core.server.stack-from-recipe-json
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-from-recipe-json.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/stack-from-recipe-json.js`

```javascript
// Read a recipe result from JSON.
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

Load `dev.latvian.mods.kubejs.item.ItemStackJS` with `Java.loadClass()`. Passing a Gson object with `item` set to `minecraft:birch_planks` and `count` set to 4 into `resultFromRecipeJson()` returned four birch planks. Calling `toItemString()` on the class with this stack returned `'4x minecraft:birch_planks'`, including the quotes.
