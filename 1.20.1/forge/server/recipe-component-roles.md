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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/recipe-component-roles.js`

```javascript
// Test an individual recipe component.
ServerEvents.recipes(event => {
	// Test an individual recipe component.
	event.forEachRecipe({ id: 'minecraft:iron_ingot_from_smelting_raw_iron' }, r => {
		const Single = Java.loadClass('dev.latvian.mods.kubejs.recipe.SingleItemMatch')
		const input = new Single(Item.of('minecraft:raw_iron'))
		const output = new Single(Item.of('minecraft:iron_ingot'))
		const a = r.getAllValueMap().get('ingredient').copy()
		const b = r.getAllValueMap().get('result').copy()
		console.info(
			'CORE1201 roles ' +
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

The iron smelting ingredient matched raw iron as an input and rejected an output test. The result matched the iron ingot as an output and rejected raw iron. These checks used `isInput` and `isOutput` on copied component values. The three role names are `INPUT`, `OUTPUT` and `OTHER`. Each resolved to the matching role.
