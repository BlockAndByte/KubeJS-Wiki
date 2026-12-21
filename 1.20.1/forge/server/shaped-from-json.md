---
title: "Decode a shaped recipe from JSON"
topic_id: core.server.shaped-from-json
kind: guide
folders:
  - server_scripts
examples:
  - core.server.shaped-from-json.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/shaped-from-json.js`

## Syntax

`new Shaped().fromJson(id, json)`

Pass a recipe ID and parsed recipe data. Read the `shaped` line. This decodes the recipe in memory.

## Example

```javascript
// Decode a shaped recipe from JSON.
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
	// Decode a shaped recipe from JSON.
	const tool = new Shaped().fromJson(
		Utils.id('minecraft:diamond_hoe'),
		JsonIO.parseRaw(
			'{"pattern":["XX "," S "," S "],"key":{"X":{"item":"minecraft:diamond"},"S":{"item":"minecraft:stick"}},"result":{"item":"minecraft:diamond_hoe"},"kubejs:shrink":false,"kubejs:mirror":false,"kubejs:stage":"garden","kubejs:actions":[{"type":"keep","filter_index":1}]}'
		)
	)
	// Decode a shaped recipe from JSON.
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

The hoe retained nine slots because `kubejs:shrink` was false. The decoded recipe kept its `garden` stage and one ingredient action.
