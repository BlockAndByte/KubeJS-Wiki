---
title: Read a single ingredient from JSON
topic_id: core.server.ingredient-json
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-json.example
section: Server scripts
related:
  - core.server.ingredient-parse
  - core.server.ingredient-stacks
  - core.server.ingredient-sized-tag
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Ingredient.parseJson(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:stick'` | JSON input to parse. |

`Ingredient.parseJson(value).orThrow` unwraps the parsed ingredient or throws on failure. Here the JSON value is a string.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the or throw result in match.
	const match = Ingredient.parseJson('minecraft:stick').orThrow
	console.info(
		'ingredient-json ' +
			(match.test(Item.of('minecraft:stick')) +
				' / ' +
				match.test(Item.of('minecraft:stone')))
	)
})
```

## What it does

The JSON string represents a stick. The resulting ingredient accepts a stick and rejects stone.
