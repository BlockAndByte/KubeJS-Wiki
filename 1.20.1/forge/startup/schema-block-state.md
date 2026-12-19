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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/schema-block-state.js`

```javascript
// Write a block state in a recipe schema.
StartupEvents.recipeSchemaRegistry(event => {
	const c = event.components
	function round(name, source) {
		const comp = c[name]()
		// Write a block state in a recipe schema.
		const value = comp.read(null, source)
		// Write a block state in a recipe schema.
		return String(comp.write(null, value))
	}
	const roles = ['input', 'output', 'other']
	const log = 'minecraft:oak_log[axis=x]'
	console.info(
		'CORE1201 plain ' +
			roles
				// Write a block state in a recipe schema.
				.map(k => round(k + 'Block', 'minecraft:stone').includes('minecraft:stone'))
				.join('/') +
			' END'
	)
	console.info(
		'CORE1201 structured ' +
			roles
				// Write a block state in a recipe schema.
				.map(k => JSON.parse(round(k + 'BlockState', log)).Properties.axis)
				.join('/') +
			' END'
	)
	console.info(
		'CORE1201 text ' +
			// Write a block state in a recipe schema.
			roles.map(k => JSON.parse(round(k + 'BlockStateString', log)) === log).join('/') +
			' END'
	)
})
```

## What it does

The input, output and other block state components preserved the X axis in `minecraft:oak_log[axis=x]`. The structured variants stored it in `Properties.axis`. The string variants kept the bracket notation.
