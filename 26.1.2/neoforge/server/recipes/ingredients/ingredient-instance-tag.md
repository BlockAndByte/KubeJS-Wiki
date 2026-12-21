---
title: Get an ingredient tag
topic_id: core.server.ingredient-instance-tag
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-instance-tag.example
section: Server scripts
related:
  - core.server.ingredient-strict
  - core.server.ingredient-except
  - core.server.ingredient-instance-first
  - core.server.ingredient-key
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ingredient.tagKey.location()` reads the identifier from a tag ingredient.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'ingredient-instance-tag ' + Ingredient.of('#minecraft:logs').tagKey.location()
	)
})
```

## What it does

Reads the `minecraft:logs` tag key from an ingredient.
