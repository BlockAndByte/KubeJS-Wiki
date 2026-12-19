---
title: "Restore default special recipe flags"
topic_id: core.server.reset-special-flags
kind: guide
folders:
  - server_scripts
examples:
  - core.server.reset-special-flags.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/reset-special-flags.js`

```javascript
// Restore default special recipe flags.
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

Calling `reset()` on `SpecialRecipeSerializerManager.INSTANCE` cleared the overrides. Armor dyeing returned to special status. The diamond hoe and iron smelting returned to ordinary status.
