---
layout: wiki
title: "Format an item name"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the name text for use below.
	const name = 'diamond_hoe'
	console.info(
		'string-case ' +
			(StringUtils.snakeCaseToCamelCase(name) +
				' / ' +
				StringUtils.snakeCaseToTitleCase(name) +
				' / ' +
				StringUtils.toTitleCase('diamond hoe') +
				' / ' +
				StringUtils.toTitleCase('diamond hoe', true))
	)
})
```

## What it does

The snake-case helpers produce `diamondHoe` and `Diamond Hoe`. Both title-case calls on the space-separated input returned `Diamond hoe`.
