---
title: "Convert recipe time to ticks"
topic_id: core.startup.schema-time
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.schema-time.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/schema-time.js`

## Syntax

`c.name().read(context, value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `context` | `null` | Context passed to the component when interpreting the supplied data. |
| `value` | `value` | Source to read. |

`comp.read(context, value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `context` | `null` | Context passed to the component when interpreting the supplied data. |
| `value` | `x` | Source to read. |

`read(context, value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `context` | `'ticks'` | Context passed to the component when interpreting the supplied data. |
| `value` | `2` | Source to read. |

`c.time(time).read(context, value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `time` | `{ name: 'pair', scale: 2 }` | Name and scaling settings for the time component. |
| `context` | `null` | Context passed to the component when interpreting the supplied data. |
| `value` | `5` | Source to read. |

The helper selects a time component by name. Read the `time` line for tick, second, minute, explicit-unit and scaled values.

## Example

```javascript
// Convert recipe time to ticks.
StartupEvents.recipeSchemaRegistry(event => {
	// Access the recipe component factories.
	const c = event.components
	function read(name, value) {
		// Convert recipe time to ticks.
		return Number(c[name]().read(null, value))
	}
	function range(name) {
		// Build the requested component with bounds of 2 and 7.
		const comp = c[name]({ min: 2, max: 7 })
		// Convert recipe time to ticks.
		return [1, 5, 9].map(x => Number(comp.read(null, x))).join(',')
	}
	console.info(
		'time ' +
			[
				// Convert recipe time to ticks.
				read('ticks', 2),
				// Convert recipe time to ticks.
				read('seconds', 2),
				// Convert recipe time to ticks.
				read('minutes', 2),
				// Convert recipe time to ticks.
				read('ticks', '3s'),
				// Convert recipe time to ticks.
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
				// Convert recipe time to ticks.
				.map(k => read(k, -3))
				.join('/')
	)
	console.info(
		'positive ' +
			['intNumber', 'longNumber', 'floatNumber', 'doubleNumber']
				// Convert recipe time to ticks.
				.map(k => read(k, 3))
				.join('/')
	)
})
```

## What it does

In `event.components`, the `ticks()`, `seconds()` and `minutes()` components read the number two as 2, 40 and 2400 ticks respectively. The ticks component also accepted `'3s'` as 60 ticks. A custom time component with a scale of two read five as ten ticks.
