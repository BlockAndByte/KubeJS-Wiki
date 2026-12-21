---
title: "Clear special flags for a namespace"
topic_id: core.server.ignore-special-mod
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ignore-special-mod.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/ignore-special-mod.js`

## Syntax

`M.ignoreSpecialMod('minecraft')`

This example changes the active serializer manager and then calls `M.reset()`. Run it separately from other scripts that customize recipe flags.

## Example

```javascript
// Clear special flags for a namespace.
ServerEvents.loaded(event => {
	// Access the active special recipe manager.
	const M = Java.loadClass(
		'dev.latvian.mods.kubejs.recipe.special.SpecialRecipeSerializerManager'
	).INSTANCE
	// Read the loaded recipes.
	const recipes = event.server.recipeManager
	// Resolve a vanilla recipe by its path.
	const get = id => recipes.byKey(Utils.id('minecraft:' + id)).get()
	// Check the shaped diamond hoe.
	const hoe = get('diamond_hoe')
	// Check the armor dyeing recipe.
	const dye = get('armor_dye')
	// Check iron smelting.
	const smelt = get('iron_ingot_from_smelting_raw_iron')
	function report(name) {
		console.info(
			'' +
				name +
				' ' +
				[M.isSpecial(hoe), M.isSpecial(dye), M.isSpecial(smelt)].join('/')
		)
	}
	report('all')
	M.ignoreSpecialMod('minecraft')
	report('none')
	M.reset()
	report('defaults')
})
```

## What it does

On `SpecialRecipeSerializerManager.INSTANCE`, calling `ignoreSpecialMod('minecraft')` cleared the special status of all three tested recipes, including armor dyeing.
