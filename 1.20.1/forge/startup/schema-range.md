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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/schema-range.js`

```javascript
// Limit a recipe number to a range.
StartupEvents.recipeSchemaRegistry(event => {
	const c = event.components
	function read(name, value) {
		// Limit a recipe number to a range.
		return Number(c[name]().read(null, value))
	}
	function range(name) {
		const comp = c[name]({ min: 2, max: 7 })
		// Limit a recipe number to a range.
		return [1, 5, 9].map(x => Number(comp.read(null, x))).join(',')
	}
	console.info(
		'CORE1201 time ' +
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
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 clamp ' +
			['intNumberRange', 'longNumberRange', 'floatNumberRange', 'doubleNumberRange']
				.map(range)
				.join('/') +
			' END'
	)
	console.info(
		'CORE1201 negative ' +
			['anyIntNumber', 'anyLongNumber', 'anyFloatNumber', 'anyDoubleNumber']
				// Limit a recipe number to a range.
				.map(k => read(k, -3))
				.join('/') +
			' END'
	)
	console.info(
		'CORE1201 positive ' +
			['intNumber', 'longNumber', 'floatNumber', 'doubleNumber']
				// Limit a recipe number to a range.
				.map(k => read(k, 3))
				.join('/') +
			' END'
	)
})
```

## What it does

The factories `intNumberRange`, `longNumberRange`, `floatNumberRange` and `doubleNumberRange` all accepted `{min:2, max:7}`. They raised one to two, kept five and lowered nine to seven.
