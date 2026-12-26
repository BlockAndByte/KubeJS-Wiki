---
title: "Check a recipe component for empty values"
topic_id: core.server.component-empty-check
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.component-empty-check.example1
  - core.server.component-empty-check.example2
---

Save the following files before starting Minecraft. Restart after changing startup scripts.

## Syntax

`part.checkEmpty(key, value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `key` | Key to look up or store. |
| `value` | `part.read(r, empty)` | Value to check with `checkEmpty`. |

Pass the sample key and a value read through the corresponding component. An empty message means the value passed.

## Examples

`kubejs/startup_scripts/component-empty-check.js`

```javascript
// Prepare the startup bindings for this example.
StartupEvents.recipeSchemaRegistry(event => {
	global.parts = {}
	'inputItem outputItem inputFluid outputFluid otherBlock otherBlockState'
		.split(' ')
		.forEach(n => (global.parts[n] = event.components[n]()))
})
```

`kubejs/server_scripts/component-empty-check.js`

```javascript
// Check a recipe component for empty values.
ServerEvents.recipes(event => {
	// Check a recipe component for empty values.
	event.forEachRecipe({ id: 'minecraft:diamond_hoe' }, r => {
		function test(name, empty, valid) {
			// Look up the component selected by the test.
			const part = global.parts[name]
			// Create a key for the sample value.
			const key = part.key('sample')
			// Check a recipe component for empty values.
			const msg = part.checkEmpty(key, part.read(r, empty))
			// Check a recipe component for empty values.
			const ok = part.checkEmpty(key, part.read(r, valid))
			return [msg.includes("can't be empty"), ok === ''].join('/')
		}
		console.info(
			'item ' +
				['inputItem', 'outputItem']
					// Check a recipe component for empty values.
					.map(n => test(n, 'minecraft:air', 'minecraft:stick'))
					.join(',')
		)
		console.info(
			'fluid ' +
				['inputFluid', 'outputFluid']
					// Check a recipe component for empty values.
					.map(n => test(n, Fluid.water(0), Fluid.water(250)))
					.join(',')
		)
		console.info(
			'block ' +
				['otherBlock', 'otherBlockState']
					// Check a recipe component for empty values.
					.map(n => test(n, 'minecraft:air', 'minecraft:stone'))
					.join(',')
		)
	})
})
```

## What it does

Call component.checkEmpty(key, value) on the value returned by component.read. An empty message meant the value passed. Both item roles rejected air and both fluid roles rejected zero water. The otherBlock and otherBlockState components rejected air but accepted stone.
