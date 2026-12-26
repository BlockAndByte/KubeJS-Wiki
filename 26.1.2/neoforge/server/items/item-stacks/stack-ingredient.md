---
title: Convert a stack to an ingredient
topic_id: core.server.stack-ingredient
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-ingredient.example
section: Server scripts
related:
  - core.server.stack-styled-lore
  - core.server.stack-compare-values
  - core.server.stack-count
  - core.server.stack-copy
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`hoe.asIngredient().test(input)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `input` | `hoe` | Candidate value to check against the predicate. |

Runs when the server finishes loading.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const hoe = Item.of('minecraft:diamond_hoe')
	console.info(
		'ingredient ' +
			hoe.asIngredient().test(hoe) +
			' ' +
			hoe.asIngredient().test(Item.of('minecraft:stick'))
	)
})
```

## What it does

The ingredient accepted the hoe and rejected a stick.
