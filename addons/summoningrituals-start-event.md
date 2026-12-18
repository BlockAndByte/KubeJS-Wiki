---
layout: wiki
title: "Identify a starting ritual"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Print the recipe ID when an altar ritual starts.

```javascript
// Log the recipe ID at the start of the ritual.
SummoningRituals.start(event => {
	// Read the recipe information for this altar.
	const info = event.recipeInfo
	console.info('Ritual start ' + info.recipeId)
})
```

## What it does

The start handler printed the active recipe ID before the timer finished.
