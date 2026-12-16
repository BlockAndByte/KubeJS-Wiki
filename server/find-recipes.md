---
layout: wiki
title: "Find matching recipe objects"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

`event.findRecipes(filter)` returns a Java collection of recipe objects. In this build, `size()`, `isEmpty()`, and iteration through `iterator()` are available from JavaScript.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const matches = event.findRecipes({ id: 'minecraft:glass' })
	if (!matches.isEmpty()) console.info(matches.iterator().next().getId())
})
```

## What it does

Writes the matching recipe object’s ID to the server log. An unmatched filter returns an empty collection.
