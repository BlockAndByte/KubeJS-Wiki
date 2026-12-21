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

`kubejs/server_scripts/reset-special-flags.js`

## Syntax

`M.reset()`

Reset overrides on the active serializer manager. Compare the `none` and `defaults` lines. Run this example separately from other flag changes.

## Example

```javascript
// Restore default special recipe flags.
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

Calling `reset()` on `SpecialRecipeSerializerManager.INSTANCE` cleared the overrides. Armor dyeing returned to special status. The diamond hoe and iron smelting returned to ordinary status.
