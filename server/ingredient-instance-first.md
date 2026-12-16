---
layout: wiki
title: "Get the first matching stack"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('ingredient-instance-first ' + Ingredient.of('minecraft:diamond').getFirst().id)
})
```

## What it does

Returns a diamond stack for the single-item ingredient.
