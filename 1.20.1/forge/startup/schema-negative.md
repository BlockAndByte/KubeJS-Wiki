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

`kubejs/startup_scripts/schema-negative.js`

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

The local helper selects the component by name and reads the second argument with it. See the `negative` line.

## Example

```javascript
// Read negative recipe values.
StartupEvents.recipeSchemaRegistry(event => {
	// Access the recipe component factories.
	const c = event.components
	function read(name, value) {
		// Read negative recipe values.
		return Number(c[name]().read(null, value))
	}
	function range(name) {
		// Build the requested component with bounds of 2 and 7.
		const comp = c[name]({ min: 2, max: 7 })
		// Read negative recipe values.
		return [1, 5, 9].map(x => Number(comp.read(null, x))).join(',')
	}
	console.info(
		'time ' +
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
				// Read negative recipe values.
				.map(k => read(k, -3))
				.join('/')
	)
	console.info(
		'positive ' +
			['intNumber', 'longNumber', 'floatNumber', 'doubleNumber']
				// Read negative recipe values.
				.map(k => read(k, 3))
				.join('/')
	)
})
```

## What it does

The `anyIntNumber`, `anyLongNumber`, `anyFloatNumber` and `anyDoubleNumber` components all preserved minus three.
