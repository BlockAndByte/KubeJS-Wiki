---
title: "Check ingredient matches after JSON conversion"
topic_id: core.client.ingredient-json
kind: guide
folders:
  - client_scripts
examples:
  - core.client.ingredient-json.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/ingredient-json.js`

The example reads the active level on client tick 40. Run it with a world loaded.

## Syntax

`i.toJson()`

Use the ingredient’s serializer to parse the JSON back into an ingredient. Compare the two pairs of results before checking the available readers.

## Example

```javascript
// Check ingredient matches after JSON conversion.
let ticks = 0
// Compare the filters on tick 40.
ClientEvents.tick(event => {
	if (++ticks === 40) {
		var Tabs = Java.loadClass('net.minecraft.world.item.CreativeModeTabs')
		// Check ingredient matches after JSON conversion.
		Tabs.tryRebuildTabContents(
			Client.level.enabledFeatures(),
			false,
			Client.level.registryAccess()
		)
		var inputs = [
			IngredientHelper.wildcard(),
			IngredientHelper.mod('minecraft'),
			IngredientHelper.regex(/^minecraft:diamond_/),
			IngredientHelper.creativeTab(
				Utils.findCreativeTab('minecraft:tools_and_utilities')
			),
			IngredientHelper[
				// Check ingredient matches after JSON conversion.
				'custom(net.minecraft.world.item.crafting.Ingredient,java.util.function.Predicate)'
			](Ingredient.all, s => s.id === 'minecraft:diamond_hoe'),
			// Check ingredient matches after JSON conversion.
			Ingredient.custom('minecraft:diamond_hoe', s => s.count > 0)
		]
		var sample = i =>
			[
				i.test(Item.of('minecraft:diamond_hoe')),
				i.test(Item.of('minecraft:apple'))
			].join(',')
		inputs.forEach(i => {
			// Serialize the current ingredient.
			const json = i.toJson()
			// Get its matching serializer.
			const serializer = i.getSerializer()
			// Select the JSON overload to rebuild the filter.
			const read = serializer['parse(com.google.gson.JsonObject)'](json)
			console.info(
				'' +
					[
						json.get('type').asString,
						sample(i),
						sample(read),
						serializer.fromJson() != null,
						serializer.fromNet() != null
					].join('/')
			)
		})
	}
})
```

## What it does

The wildcard and Minecraft namespace ingredients kept accepting both the diamond hoe and the apple. The diamond ID pattern and the Tools and Utilities tab kept accepting only the hoe. These results compare the same two items before and after parsing the ingredient JSON.

## Issues

> The plain `kubejs:custom` filter accepted the apple after conversion even though its original predicate rejected it. The UUID-backed `kubejs:custom_predicate` lost the hoe match and rejected both inputs. Keep essential matching logic out of a serialized JavaScript callback.
