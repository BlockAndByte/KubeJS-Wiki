---
title: Find matching recipe objects
topic_id: core.server.find-recipes
kind: guide
folders:
  - server_scripts
examples:
  - core.server.find-recipes.example
section: Server scripts
related:
  - core.server.count-recipes
  - core.server.find-recipe-ids
  - core.server.look-up-recipe-helper
  - core.server.for-each-recipe
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

`event.findRecipes(filter)` returns a Java collection of recipe objects. In this build, `size()`, `isEmpty()`, and iteration through `iterator()` are available from JavaScript.

## Syntax

`event.findRecipes(filter)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `{ id: 'minecraft:glass' }` | Limits which entries the call affects. |

`ServerEvents.recipes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.recipes` fires. |

`event.findRecipes(filter)` returns recipe objects. Check for a match before reading its ID.

Runs while recipes are being built.

`event.findRecipes({ id: 'minecraft:glass' })` Find the minecraft:glass recipe.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const matches = event.findRecipes({ id: 'minecraft:glass' })
	if (!matches.empty) console.info(matches.iterator().next().getId())
})
```

## What it does

Writes the matching recipe object’s ID to the server log. An unmatched filter returns an empty collection.
