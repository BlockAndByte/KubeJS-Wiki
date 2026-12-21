---
title: "Adjust a recipe int range"
topic_id: core.startup.int-recipe-range
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.int-recipe-range.example1
---

Look for `int-recipe-range` in the log.

Save this in `kubejs/startup_scripts/int-recipe-range.js`. Restart the server.

## Syntax

`Numbers.intRange(1, 9)`

The first number sets the lower bound and the second sets the upper bound. Compare the original bounds with the narrower range of 3 through 7.

## Example

```javascript
// Adjust a recipe int range.
StartupEvents.recipeSchemaRegistry(event => {
	// Access the recipe component factories.
	const c = event.components
	// Load the numeric component factories.
	const Numbers = Java.loadClass('dev.latvian.mods.kubejs.recipe.component.NumberComponent')
	function check(id, original) {
		// Create a narrower range without changing the original.
		const limited = original.min(3).max(7)
		console.info(
			'int-recipe-range ' +
				id +
				' ' +
				[
					Number(original.min()),
					Number(original.max()),
					Number(limited.min()),
					Number(limited.max()),
					// Adjust a recipe int range.
					Number(limited.read(null, 0)),
					// Adjust a recipe int range.
					Number(limited.read(null, 12)),
					// Adjust a recipe int range.
					Number(limited.read(null, 4.5))
				].join('/')
		)
	}
	// Adjust a recipe int range.
	check('int', Numbers.intRange(1, 9))
})
```

## What it does

Load `dev.latvian.mods.kubejs.recipe.component.NumberComponent` with `Java.loadClass()`. Its `intRange(1, 9)` created the initial range. Calling `min(3).max(7)` produced a new range. It read 0 as 3, 12 as 7 and 4.5 as 4.
