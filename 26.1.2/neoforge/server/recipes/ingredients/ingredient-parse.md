---
title: Parse an ingredient string
topic_id: core.server.ingredient-parse
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-parse.example
section: Server scripts
related:
  - core.server.ingredient-data
  - core.server.ingredient-json
  - core.server.ingredient-stacks
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Ingredient.parseString(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `'minecraft:diamond'` | Input string to parse. |

`Ingredient.parseString(text).orThrow` unwraps the result or throws if parsing failed.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'ingredient-parse ' +
			Ingredient.parseString('minecraft:diamond')
				.orThrow
				.test(Item.of('minecraft:diamond'))
	)
})
```

## What it does

Parses the diamond ID and tests a diamond stack against the result. The match returns `true`.
