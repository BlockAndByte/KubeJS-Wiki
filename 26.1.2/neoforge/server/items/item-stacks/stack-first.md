---
title: Read an ingredient and tag key
topic_id: core.server.stack-first
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-first.example
section: Server scripts
related:
  - core.server.stack-item-json
  - core.server.stack-item-reader
  - core.server.stack-identity
  - core.server.round-trip-stack-codec
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Ingredient.first(ingredient)` returns the first matching stack. `Ingredient.tagKeyOf(ingredient)` reads the key from a tag ingredient.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create an ingredient that matches sticks.
	const sticks = Ingredient.of('minecraft:stick')
	console.info(
		'first ' +
			Ingredient.isIngredient(sticks) +
			' ' +
			Ingredient.first(sticks).id +
			' ' +
			Ingredient.tagKeyOf(Ingredient.of('#minecraft:planks'))
	)
})
```

## What it does

The first match was a stick. The planks lookup returned the `minecraft:planks` item tag key.
