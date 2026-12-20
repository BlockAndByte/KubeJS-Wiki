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

```javascript
// Clear special flags for a namespace.
ServerEvents.loaded(event => {
	const M = Java.loadClass(
		'dev.latvian.mods.kubejs.recipe.special.SpecialRecipeSerializerManager'
	).INSTANCE
	const recipes = event.server.recipeManager
	const get = id => recipes.byKey(Utils.id('minecraft:' + id)).get()
	const hoe = get('diamond_hoe')
	const dye = get('armor_dye')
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
