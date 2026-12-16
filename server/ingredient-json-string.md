---
layout: wiki
title: "Serialize an ingredient with NBT operations"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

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
