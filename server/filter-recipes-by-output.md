---
layout: wiki
title: "Filter recipes by output"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Add `output` to match a recipe that produces the given item.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	console.info(event.countRecipes({ id: 'minecraft:glass', output: 'minecraft:glass' }))
})
```

## What it does

Logs `1` for the recipe that produces glass. A glass pane output filter gives `0` for the same ID.
