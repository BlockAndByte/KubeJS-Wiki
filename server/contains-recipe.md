---
layout: wiki
title: "Check whether a recipe exists"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

`event.containsRecipe(filter)` returns a boolean for the supplied filter.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	console.info(event.containsRecipe({ id: 'minecraft:glass' }))
})
```

## What it does

Writes whether the vanilla glass recipe exists to the server log. If the ID is absent, the result is `false`.
