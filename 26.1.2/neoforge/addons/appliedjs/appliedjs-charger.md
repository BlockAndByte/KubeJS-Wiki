---
title: Register a charger recipe
topic_id: addon.appliedjs.appliedjs-charger
kind: guide
addon_id: appliedjs
folders:
  - server_scripts
examples:
  - addon.appliedjs.appliedjs-charger.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Charge a book to make the AE2 guide.

## Syntax

`event.recipes.ae2.charger(result, input).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `result` | `'ae2:guide'` | Item or stack produced by the recipe. |
| `input` | `'minecraft:book'` | Ingredient to process. |
| `id` | `'kubejs:example_charger'` | Recipe ID used to look up or replace this recipe. |

`event.recipes.ae2.charger(result, input)` takes the guide first and the book second.

## Example

```javascript
// Replace the existing AE2 recipe without duplicating it.
ServerEvents.recipes(event => {
	// Remove the original by its exact ID.
	event.remove({ id: 'ae2:charger/guide' })
	// Charge a book to make the AE2 guide.
	// Output, input.
	event.recipes.ae2.charger('ae2:guide', 'minecraft:book').id('kubejs:example_charger')
})
```

## What it does

The replacement charger recipe has the AE2 guide as its result. This example replaces the existing recipe with the same ingredients under a new ID.
