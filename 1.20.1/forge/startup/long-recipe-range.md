---
title: "Adjust a recipe long range"
topic_id: core.startup.long-recipe-range
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.long-recipe-range.example1
---

Look for `CORE1201 long-recipe-range` in the log.

Save this in `kubejs/startup_scripts/long-recipe-range.js`. Restart the server.

```javascript
// Adjust a recipe long range.
StartupEvents.recipeSchemaRegistry(event => {
	const c = event.components
	const Numbers = Java.loadClass('dev.latvian.mods.kubejs.recipe.component.NumberComponent')
	function check(id, original) {
		const limited = original.min(3).max(7)
		console.info(
			'CORE1201 long-recipe-range ' +
				id +
				' ' +
				[
					Number(original.min()),
					Number(original.max()),
					Number(limited.min()),
					Number(limited.max()),
					// Adjust a recipe long range.
					Number(limited.read(null, 0)),
					// Adjust a recipe long range.
					Number(limited.read(null, 12)),
					// Adjust a recipe long range.
					Number(limited.read(null, 4.5))
				].join('/') +
				' END'
		)
	}
	// Adjust a recipe long range.
	check('long', Numbers.longRange(1, 9))
})
```

## What it does

Load `dev.latvian.mods.kubejs.recipe.component.NumberComponent` with `Java.loadClass()`. Its `longRange(1, 9)` created the initial range. Calling `min(3).max(7)` produced a new range. It read 0 as 3, 12 as 7 and 4.5 as 4.
