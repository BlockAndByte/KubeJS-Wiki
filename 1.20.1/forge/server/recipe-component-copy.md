---
title: "Change a recipe component copy"
topic_id: core.server.recipe-component-copy
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-component-copy.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/recipe-component-copy.js`

```javascript
// Change a recipe component copy.
ServerEvents.recipes(event => {
	// Change a recipe component copy.
	event.forEachRecipe({ id: 'minecraft:iron_ingot_from_smelting_raw_iron' }, r => {
		const Single = Java.loadClass('dev.latvian.mods.kubejs.recipe.SingleItemMatch')
		const input = new Single(Item.of('minecraft:raw_iron'))
		const output = new Single(Item.of('minecraft:iron_ingot'))
		const a = r.getAllValueMap().get('ingredient').copy()
		const b = r.getAllValueMap().get('result').copy()
		console.info(
			'CORE1201 roles ' +
				[
					// Change a recipe component copy.
					a.isInput(r, input),
					// Change a recipe component copy.
					a.isOutput(r, output),
					// Change a recipe component copy.
					b.isInput(r, input),
					// Change a recipe component copy.
					b.isOutput(r, output),
					// Change a recipe component copy.
					b.isOutput(r, input)
				].join('/') +
				' END'
		)
		const initial = b.shouldWrite()
		const old = b.setValue(null)
		const invalid = b.checkEmpty().includes("can't be null")
		b.setValue(old)
		const reset = b.shouldWrite()
		b.write()
		console.info(
			'CORE1201 copy ' +
				[
					initial,
					invalid,
					reset,
					b.shouldWrite(),
					b.checkEmpty() === '',
					r.getAllValueMap().get('result').shouldWrite()
				].join('/') +
				' END'
		)
	})
})
```

## What it does

On a copy of the iron ingot result, `setValue(null)` made `checkEmpty()` report a missing required value. Restoring the previous value cleared the report. Calling `write()` set `shouldWrite()` on the copy only.
