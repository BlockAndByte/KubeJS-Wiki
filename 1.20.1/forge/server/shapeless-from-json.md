---
title: "Decode a shapeless recipe from JSON"
topic_id: core.server.shapeless-from-json
kind: guide
folders:
  - server_scripts
examples:
  - core.server.shapeless-from-json.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/shapeless-from-json.js`

## Syntax

`new Free().fromJson(id, json)`

The variable `Free` holds the shapeless serializer class. Pass a recipe ID and parsed data. Read the `shapeless` line.

## Example

```javascript
// Decode a shapeless recipe from JSON.
ServerEvents.loaded(event => {
	// Use the server registry to read results.
	const s = event.server
	// Load the shaped serializer.
	const Shaped = Java.loadClass(
		'dev.latvian.mods.kubejs.recipe.special.ShapedKubeJSRecipe$SerializerKJS'
	)
	// Load the shapeless serializer.
	const Free = Java.loadClass(
		'dev.latvian.mods.kubejs.recipe.special.ShapelessKubeJSRecipe$SerializerKJS'
	)
	// Decode a shapeless recipe from JSON.
	const tool = new Shaped().fromJson(
		Utils.id('minecraft:diamond_hoe'),
		JsonIO.parseRaw(
			'{"pattern":["XX "," S "," S "],"key":{"X":{"item":"minecraft:diamond"},"S":{"item":"minecraft:stick"}},"result":{"item":"minecraft:diamond_hoe"},"kubejs:shrink":false,"kubejs:mirror":false,"kubejs:stage":"garden","kubejs:actions":[{"type":"keep","filter_index":1}]}'
		)
	)
	// Decode a shapeless recipe from JSON.
	const wood = new Free().fromJson(
		Utils.id('minecraft:birch_planks'),
		JsonIO.parseRaw(
			'{"ingredients":[{"tag":"minecraft:birch_logs"}],"result":{"item":"minecraft:birch_planks","count":4},"kubejs:stage":"wood"}'
		)
	)
	function report(r) {
		// Read the decoded output stack.
		const out = r.getResultItem(s.registryAccess())
		return [
			out.id,
			out.count,
			r.ingredients.size(),
			r.kjs$getStage(),
			r.kjs$getIngredientActions().size()
		].join('/')
	}
	console.info('shaped ' + report(tool))
	console.info('shapeless ' + report(wood))
})
```

## What it does

The birch log tag became one ingredient. The recipe kept its four-plank output and `wood` stage. Without an actions array, the recipe had zero ingredient actions.
