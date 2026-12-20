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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/shapeless-from-json.js`

```javascript
// Decode a shapeless recipe from JSON.
ServerEvents.loaded(event => {
	const s = event.server
	const Shaped = Java.loadClass(
		'dev.latvian.mods.kubejs.recipe.special.ShapedKubeJSRecipe$SerializerKJS'
	)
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

The shapeless KubeJS serializer decoded a birch log tag as one ingredient and kept the four-plank result and wood stage. Without an actions array the recipe had zero ingredient actions. Pass Forge’s empty condition context as a third argument to `fromJson` when needed. Both forms preserved the recipe ID and two ingredients for one granite block. Registration rejected an identifier containing spaces and uppercase letters.
