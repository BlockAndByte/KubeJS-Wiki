---
title: Find matching recipe IDs
topic_id: core.server.find-recipe-ids
kind: guide
folders:
  - server_scripts
examples:
  - core.server.find-recipe-ids.example
section: Server scripts
related:
  - core.server.contains-recipe
  - core.server.count-recipes
  - core.server.find-recipes
  - core.server.look-up-recipe-helper
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

`event.findRecipeIds(filter)` returns a Java collection of identifiers. Use `String()` to get a comparable text ID.

## Syntax

`event.findRecipeIds(filter)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `{ id: 'minecraft:glass' }` | Limits which entries the call affects. |

`ServerEvents.recipes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.recipes` fires. |

`event.findRecipeIds(filter)` returns matching identifiers. Check for an empty collection before taking the first.

Runs while recipes are being built.

`event.findRecipeIds({ id: 'minecraft:glass' })` Store the find recipe ids result in ids.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the find recipe ids result in ids.
	const ids = event.findRecipeIds({ id: 'minecraft:glass' })
	if (!ids.empty) console.info(String(ids.iterator().next()))
})
```

## What it does

Writes the matching recipe ID to the server log as text. An unmatched filter returns an empty collection.
