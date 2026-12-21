---
title: "Test an individual recipe component"
topic_id: core.server.recipe-component-roles
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-component-roles.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/recipe-component-roles.js`

## Syntax

`a.isInput(r, input)`

Supply the recipe and the item matcher. Compare the copied ingredient with the result using `isInput` and `isOutput`.

## Example

```javascript
// Test an individual recipe component.
ServerEvents.recipes(event => {
	// Test an individual recipe component.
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
					// Test an individual recipe component.
					a.isInput(r, input),
					// Test an individual recipe component.
					a.isOutput(r, output),
					// Test an individual recipe component.
					b.isInput(r, input),
					// Test an individual recipe component.
					b.isOutput(r, output),
					// Test an individual recipe component.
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

The iron smelting ingredient matched raw iron as an input and rejected an output test. The result matched the iron ingot as an output and rejected raw iron. These checks used `isInput` and `isOutput` on copied component values. The three role names are `INPUT`, `OUTPUT` and `OTHER`. Each resolved to the matching role.
