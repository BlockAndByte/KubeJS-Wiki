---
layout: wiki
title: "Name a fluid stack"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Set the initial data value.
	const data = { 'minecraft:custom_name': 'Spring Water' }
	// Store the of result in a.
	const a = Fluid.of('minecraft:water', data)
	// Store the of result in b.
	const b = Fluid.of('minecraft:water', 500, data)
	console.info(
		'fluid-data ' +
			(a.get('minecraft:custom_name').getString() +
				' ' +
				b.get('minecraft:custom_name').getString() +
				' ' +
				b.getAmount() +
				' ' +
				b.getHoverName().getString())
	)
})
```

## What it does

Both forms store **Spring Water** under `minecraft:custom_name`. The explicit amount is 500 mB. Reading the hover name still returned **Water**.
