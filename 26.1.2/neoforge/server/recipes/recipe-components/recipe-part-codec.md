---
title: Reuse a component codec
topic_id: core.server.recipe-part-codec
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-part-codec.example
section: Server scripts
related:
  - core.server.recipe-part-list-type
  - core.server.recipe-part-type
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ingredient.withCodec(codec).typeInfo().toString()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `codec` | `ingredient.codec()` | Codec used to read and write the value. |

`ingredient.withCodec(codec)` supplies a codec. Comparing type information only checks the reported type.

This handler takes the first match for `minecraft:glass` during `ServerEvents.recipes`. Keep that recipe loaded.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const glass = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Read the component for the smelting ingredient.
	const ingredient = glass.schema.getKey('ingredient').component
	console.info(
		'recipe-part-codec ' + ingredient.withCodec(ingredient.codec()).typeInfo().toString()
	)
})
```

## What it does

Reusing the ingredient codec preserved the `Ingredient` type.
