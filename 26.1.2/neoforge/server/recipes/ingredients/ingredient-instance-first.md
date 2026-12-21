---
title: Get the first matching stack
topic_id: core.server.ingredient-instance-first
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-instance-first.example
section: Server scripts
related:
  - core.server.ingredient-except
  - core.server.ingredient-instance-tag
  - core.server.ingredient-key
  - core.server.ingredient-and
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ingredient.first` returns the first stack. Use `.id` to read its item identifier.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('ingredient-instance-first ' + Ingredient.of('minecraft:diamond').first.id)
})
```

## What it does

Returns a diamond stack for the single-item ingredient.
