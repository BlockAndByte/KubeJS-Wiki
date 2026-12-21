---
title: Serialize an ingredient with NBT operations
topic_id: core.server.ingredient-json-string
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-json-string.example
section: Server scripts
related:
  - core.server.ingredient-stacks
  - core.server.ingredient-sized-tag
  - core.server.ingredient-sugar
  - core.server.ingredient-format-lava-flat
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ingredient.toIngredientString(ops)` serializes an ingredient. The example supplies Minecraft’s NBT operations.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'ingredient-json-string ' +
			Ingredient.of('minecraft:diamond').toIngredientString(
				Java.loadClass('net.minecraft.nbt.NbtOps').INSTANCE
			)
	)
})
```

## What it does

Serializes the single-item ingredient as the quoted item ID `minecraft:diamond`.
