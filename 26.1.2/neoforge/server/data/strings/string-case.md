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
  - core.server.util-regex
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`StringUtils.snakeCaseToCamelCase(name)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `name` | Name used to identify the entry. |

Runs when the server finishes loading.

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
