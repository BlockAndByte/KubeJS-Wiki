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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/shaped-from-json.js`

```javascript
// Decode a shaped recipe from JSON.
ServerEvents.loaded(event => {
	const s = event.server
	const Shaped = Java.loadClass(
		'dev.latvian.mods.kubejs.recipe.special.ShapedKubeJSRecipe$SerializerKJS'
	)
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
		const out = r.getResultItem(s.registryAccess())
		return [
			out.id,
			out.count,
			r.ingredients.size(),
			r.kjs$getStage(),
			r.kjs$getIngredientActions().size()
		].join('/')
	}
	console.info('CORE1201 shaped ' + report(tool) + ' END')
	console.info('CORE1201 shapeless ' + report(wood) + ' END')
})
```

## What it does

The shaped KubeJS serializer kept nine ingredient slots for a padded diamond hoe pattern with kubejs:shrink set to false. The decoded recipe retained its garden stage and one ingredient action. Pass Forge’s empty condition context as a third argument to `fromJson` when needed. Both forms preserved the recipe ID and nine slots for one diamond pickaxe. Registration rejected an identifier containing spaces and uppercase letters.
