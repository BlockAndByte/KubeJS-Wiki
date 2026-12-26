---
title: Get the tag key of an ingredient
topic_id: core.server.ingredient-key
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-key.example
section: Server scripts
related:
  - core.server.ingredient-instance-tag
  - core.server.ingredient-instance-first
  - core.server.ingredient-and
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Ingredient.tagKeyOf(ingredient).location()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ingredient` | `Ingredient.of('#minecraft:logs')` | Ingredient to match. |

`Ingredient.tagKeyOf(ingredient)` takes a tag ingredient. Call `location()` on the returned key.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'ingredient-key ' + Ingredient.tagKeyOf(Ingredient.of('#minecraft:logs')).location()
	)
})
```

## What it does

Reads the tag key and logs its identifier without the leading `#`.
