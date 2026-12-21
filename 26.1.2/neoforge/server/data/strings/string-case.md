---
title: Format an item name
topic_id: core.server.string-case
kind: guide
folders:
  - server_scripts
examples:
  - core.server.string-case.example
section: Server scripts
related:
  - core.server.guide-patterns-flag-i
  - core.server.guide-patterns-roundtrip
  - core.server.util-regex
  - core.server.guide-patterns-match
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`StringUtils.snakeCaseToCamelCase(name)`

## Example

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
				// Input text, ignore special characters.
				StringUtils.toTitleCase('diamond hoe', true))
	)
})
```

## What it does

The snake-case helpers produce `diamondHoe` and `Diamond Hoe`. Both title-case calls on the space-separated input returned `Diamond hoe`.
