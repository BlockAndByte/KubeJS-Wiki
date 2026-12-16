---
layout: wiki
title: "Count a filtered recipe stream"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	console.info('recipe-stream ' + event.recipeStream({ id: 'minecraft:glass' }).count())
})
```

## What it does

The stream contains one recipe with the exact ID `minecraft:glass`.
