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

`kubejs/server_scripts/recipe-component-copy.js`

## Syntax

`r.getAllValueMap().get('result').copy()`

The `copy` line compares the write flag on the copy with the original result entry.

## Example

```javascript
// Change a recipe component copy.
ServerEvents.recipes(event => {
	// Change a recipe component copy.
	event.forEachRecipe({ id: 'minecraft:iron_ingot_from_smelting_raw_iron' }, r => {
		// Load the single-item matcher.
		const Single = Java.loadClass('dev.latvian.mods.kubejs.recipe.SingleItemMatch')
		// Match raw iron as an ingredient.
		const input = new Single(Item.of('minecraft:raw_iron'))
		// Match the iron ingot as a result.
		const output = new Single(Item.of('minecraft:iron_ingot'))
		// Copy the ingredient entry.
		const a = r.getAllValueMap().get('ingredient').copy()
		// Copy the output entry.
		const b = r.getAllValueMap().get('result').copy()
		console.info(
			'roles ' +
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
				].join('/')
		)
		// Read the initial write flag.
		const initial = b.shouldWrite()
		// Save the old value while clearing the copy.
		const old = b.setValue(null)
		// Check the error for a missing required result.
		const invalid = b.checkEmpty().includes("can't be null")
		b.setValue(old)
		// Read the flag after restoring the value.
		const reset = b.shouldWrite()
		b.write()
		console.info(
			'copy ' +
				[
					initial,
					invalid,
					reset,
					b.shouldWrite(),
					b.checkEmpty() === '',
					r.getAllValueMap().get('result').shouldWrite()
				].join('/')
		)
	})
})
```

## What it does

On a copy of the iron ingot result, `setValue(null)` made `checkEmpty()` report a missing required value. Restoring the previous value cleared the report. Calling `write()` set `shouldWrite()` on the copy only.
