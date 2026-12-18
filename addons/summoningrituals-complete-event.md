---
layout: wiki
title: "Identify a completed ritual"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Print the recipe ID when an altar ritual finishes.

```javascript
// Log the recipe ID at completion.
SummoningRituals.complete(event => {
	// Read the recipe information for this altar.
	const info = event.recipeInfo
	console.info('Ritual complete ' + info.recipeId)
})
```

## What it does

The completion handler printed the ID after the altar produced the item.
