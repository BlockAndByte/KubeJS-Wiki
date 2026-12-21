---
title: "Adjust a recipe double range"
topic_id: core.startup.double-recipe-range
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.double-recipe-range.example1
---

Look for `double-recipe-range` in the log.

Save this in `kubejs/startup_scripts/double-recipe-range.js`. Restart the server.

## Syntax

`Numbers.doubleRange(1, 9)`

The arguments are the minimum and maximum. The example then narrows the range to 3 through 7.

## Example

```javascript
// Adjust a recipe double range.
StartupEvents.recipeSchemaRegistry(event => {
	// Access the recipe component factories.
	const c = event.components
	// Load the numeric recipe factories.
	const Numbers = Java.loadClass('dev.latvian.mods.kubejs.recipe.component.NumberComponent')
	function check(id, original) {
		// Keep the original range and create a narrower one.
		const limited = original.min(3).max(7)
		console.info(
			'double-recipe-range ' +
				id +
				' ' +
				[
					Number(original.min()),
					Number(original.max()),
					Number(limited.min()),
					Number(limited.max()),
					// Adjust a recipe double range.
					Number(limited.read(null, 0)),
					// Adjust a recipe double range.
					Number(limited.read(null, 12)),
					// Adjust a recipe double range.
					Number(limited.read(null, 4.5))
				].join('/')
		)
	}
	// Adjust a recipe double range.
	check('double', Numbers.doubleRange(1, 9))
})
```

## What it does

Load `dev.latvian.mods.kubejs.recipe.component.NumberComponent` with `Java.loadClass()`. Its `doubleRange(1, 9)` created the initial range. Calling `min(3).max(7)` produced a new range. It read 0 as 3, 12 as 7 and 4.5 as 4.5.
