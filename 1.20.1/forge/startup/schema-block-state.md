---
title: "Write a block state in a recipe schema"
topic_id: core.startup.schema-block-state
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.schema-block-state.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/schema-block-state.js`

## Syntax

`comp.write(context, value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `context` | `null` | The example passes null for the serialization context. |
| `value` | `value` | Block state to serialize. |

The helper reads a block state and writes it back using the selected component. Compare the `structured` and `text` lines.

## Example

```javascript
// Write a block state in a recipe schema.
StartupEvents.recipeSchemaRegistry(event => {
	// Access the recipe component factories.
	let c = event.components
	function round(name, source) {
		// Select the component by its factory name.
		let comp = c[name]()
		// Write a block state in a recipe schema.
		let value = comp.read(null, source)
		// Write a block state in a recipe schema.
		return String(comp.write(null, value))
	}
	// Check input, output and other roles.
	let roles = ['input', 'output', 'other']
	// Use a horizontal log to make the axis easy to check.
	let log = 'minecraft:oak_log[axis=x]'
	console.info(
		'plain ' +
			roles
				// Write a block state in a recipe schema.
				.map(k => round(k + 'Block', 'minecraft:stone').includes('minecraft:stone'))
				.join('/')
	)
	console.info(
		'structured ' +
			roles
				// Write a block state in a recipe schema.
				.map(k => JSON.parse(round(k + 'BlockState', log)).Properties.axis)
				.join('/')
	)
	console.info(
		'text ' +
			// Write a block state in a recipe schema.
			roles.map(k => JSON.parse(round(k + 'BlockStateString', log)) === log).join('/')
	)
})
```

## What it does

The input, output and other block state components preserved the X axis in `minecraft:oak_log[axis=x]`. The structured variants stored it in `Properties.axis`. The string variants kept the bracket notation.
