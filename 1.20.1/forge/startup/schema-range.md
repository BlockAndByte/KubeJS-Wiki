---
title: "Limit a recipe number to a range"
topic_id: core.startup.schema-range
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.schema-range.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/schema-range.js`

## Syntax

`c[name]({ min: 2, max: 7 })`

The helper chooses a numeric range factory by name and supplies the lower and upper bounds. Compare the `clamp` values.

## Example

```javascript
// Limit a recipe number to a range.
StartupEvents.recipeSchemaRegistry(event => {
	// Access the recipe component factories.
	const c = event.components
	function read(name, value) {
		// Limit a recipe number to a range.
		return Number(c[name]().read(null, value))
	}
	function range(name) {
		// Build the requested component with bounds of 2 and 7.
		const comp = c[name]({ min: 2, max: 7 })
		// Limit a recipe number to a range.
		return [1, 5, 9].map(x => Number(comp.read(null, x))).join(',')
	}
	console.info(
		'time ' +
			[
				// Limit a recipe number to a range.
				read('ticks', 2),
				// Limit a recipe number to a range.
				read('seconds', 2),
				// Limit a recipe number to a range.
				read('minutes', 2),
				// Limit a recipe number to a range.
				read('ticks', '3s'),
				// Limit a recipe number to a range.
				Number(c.time({ name: 'pair', scale: 2 }).read(null, 5))
			].join('/')
	)
	console.info(
		'clamp ' +
			['intNumberRange', 'longNumberRange', 'floatNumberRange', 'doubleNumberRange']
				.map(range)
				.join('/')
	)
	console.info(
		'negative ' +
			['anyIntNumber', 'anyLongNumber', 'anyFloatNumber', 'anyDoubleNumber']
				// Limit a recipe number to a range.
				.map(k => read(k, -3))
				.join('/')
	)
	console.info(
		'positive ' +
			['intNumber', 'longNumber', 'floatNumber', 'doubleNumber']
				// Limit a recipe number to a range.
				.map(k => read(k, 3))
				.join('/')
	)
})
```

## What it does

The factories `intNumberRange`, `longNumberRange`, `floatNumberRange` and `doubleNumberRange` all accepted `{min:2, max:7}`. They raised one to two, kept five and lowered nine to seven.
