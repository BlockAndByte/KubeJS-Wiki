---
title: "Read negative recipe values"
topic_id: core.startup.schema-negative
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.schema-negative.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/schema-negative.js`

```javascript
// Read negative recipe values.
StartupEvents.recipeSchemaRegistry(event => {
	const c = event.components
	function read(name, value) {
		// Read negative recipe values.
		return Number(c[name]().read(null, value))
	}
	function range(name) {
		const comp = c[name]({ min: 2, max: 7 })
		// Read negative recipe values.
		return [1, 5, 9].map(x => Number(comp.read(null, x))).join(',')
	}
	console.info(
		'CORE1201 time ' +
			[
				// Read negative recipe values.
				read('ticks', 2),
				// Read negative recipe values.
				read('seconds', 2),
				// Read negative recipe values.
				read('minutes', 2),
				// Read negative recipe values.
				read('ticks', '3s'),
				// Read negative recipe values.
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
				// Read negative recipe values.
				.map(k => read(k, -3))
				.join('/') +
			' END'
	)
	console.info(
		'CORE1201 positive ' +
			['intNumber', 'longNumber', 'floatNumber', 'doubleNumber']
				// Read negative recipe values.
				.map(k => read(k, 3))
				.join('/') +
			' END'
	)
})
```

## What it does

The `anyIntNumber`, `anyLongNumber`, `anyFloatNumber` and `anyDoubleNumber` components all preserved minus three.
