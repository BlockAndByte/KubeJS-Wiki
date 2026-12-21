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

`kubejs/server_scripts/stack-from-recipe-json.js`

## Syntax

`Stacks.resultFromRecipeJson(element)`

Pass the parsed result object. Read the item ID, count and formatted stack from `output`.

## Example

```javascript
// Read a recipe result from JSON.
ServerEvents.loaded(event => {
	// Load the ingredient JSON reader.
	const Ingredients = Java.loadClass('dev.latvian.mods.kubejs.item.ingredient.IngredientJS')
	// Load the recipe result reader.
	const Stacks = Java.loadClass('dev.latvian.mods.kubejs.item.ItemStackJS')
	// Parse text into Gson elements.
	const Json = Java.loadClass('com.google.gson.JsonParser')
	// Read one item ID.
	const one = Ingredients.ofJson(Json.parseString('"minecraft:stick"'))
	// Allow either diamond or coal.
	const either = Ingredients.ofJson(
		Json.parseString('[{"item":"minecraft:diamond"},{"item":"minecraft:coal"}]')
	)
	// Check an empty array.
	const empty = Ingredients.ofJson(Json.parseString('[]'))
	// Read the output ID and stack count.
	const output = Stacks.resultFromRecipeJson(
		Json.parseString('{"item":"minecraft:birch_planks","count":4}')
	)
	console.info(
		'inputs ' +
			[
				one.test(Item.of('minecraft:stick')),
				either.test(Item.of('minecraft:coal')),
				either.test(Item.of('minecraft:diamond')),
				either.test(Item.of('minecraft:stick')),
				empty.isEmpty()
			].join('/')
	)
	console.info(
		'output ' +
			[output.id, output.count, Stacks.toItemString(output)].join('/')
	)
})
```

## What it does

Load `dev.latvian.mods.kubejs.item.ItemStackJS` with `Java.loadClass()`. Passing a Gson object with `item` set to `minecraft:birch_planks` and `count` set to 4 into `resultFromRecipeJson()` returned four birch planks. Calling `toItemString()` on the class with this stack returned `'4x minecraft:birch_planks'`, including the quotes.
