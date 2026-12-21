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

`kubejs/server_scripts/ingredient-from-json.js`

## Syntax

`Ingredients.ofJson(element)`

Pass a parsed Gson value to the Java class. The `inputs` line compares single, alternative and empty ingredients.

## Example

```javascript
// Read an ingredient from JSON.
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

Load `dev.latvian.mods.kubejs.item.ingredient.IngredientJS` with `Java.loadClass()` to call `ofJson()` on a Gson element. A string selected one item. An array of coal and diamond item objects matched either but rejected a stick. An empty array produced an empty ingredient. The global `Ingredient` lacks this method.
