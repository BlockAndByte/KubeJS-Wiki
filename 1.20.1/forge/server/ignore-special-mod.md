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

Look for `CORE1201` in the log to find the values printed by the script.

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
			'CORE1201 ' +
				name +
				' ' +
				[M.isSpecial(hoe), M.isSpecial(dye), M.isSpecial(smelt)].join('/') +
				' END'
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
