---
layout: wiki
title: "Set the count of a ritual result"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Inspect an Occultism result before using it in a recipe.

```javascript
// Inspect the result after the server loads.
ServerEvents.loaded(event => {
	// Request five sticks and read the resulting stack.
	const result = RecipeResult.of('minecraft:stick', 5)
	console.info(result.stack.getCount())
})
```

## What it does

The server logs 5. Supply the item ID and count together. This checks the result object without starting a ritual.
