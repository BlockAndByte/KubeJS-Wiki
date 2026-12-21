---
title: Parse an ingredient from a reader
topic_id: core.server.ingredient-read
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-read.example
section: Server scripts
related:
  - core.server.combine-tool-tags
  - core.server.ingredient-data
  - core.server.ingredient-parse
  - core.server.ingredient-json
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Ingredient.read(reader).orThrow` reads from a Brigadier string reader and unwraps the result.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the StringReader Java class.
	const Reader = Java.loadClass('com.mojang.brigadier.StringReader')
	console.info(
		'ingredient-read ' +
			Ingredient.read(new Reader('minecraft:stick'))
				.orThrow
				.test(Item.of('minecraft:stick'))
	)
})
```

## What it does

Reads a stick ingredient and checks that a stick stack matches it.
