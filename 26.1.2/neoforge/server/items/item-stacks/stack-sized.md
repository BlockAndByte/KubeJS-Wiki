---
title: Create a sized ingredient
topic_id: core.server.stack-sized
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-sized.example
section: Server scripts
related:
  - core.server.stack-amount
  - core.server.stack-dye
  - core.server.stack-types
  - core.server.stack-copy
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Ingredient.of(id, count)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:stick'` | Identifier of the item to match. |
| `count` | `3` | Minimum number of matching items required. |

`sticks.ingredient().test(input)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `input` | `Item.of('minecraft:stick')` | Candidate value to check against the predicate. |

`Ingredient.of(id, count)` stores a required count. Calling `.ingredient()` returns the underlying ingredient, so the final test checks the item alone.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Ingredient, required count.
	const sticks = Ingredient.of('minecraft:stick', 3)
	console.info(
		'sized ' + sticks.count() + ' ' + sticks.ingredient().test(Item.of('minecraft:stick'))
	)
})
```

## What it does

The required count was three. The underlying ingredient accepted a stick.
