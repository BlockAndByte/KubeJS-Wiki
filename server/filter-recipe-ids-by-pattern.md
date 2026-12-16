---
layout: wiki
title: "Filter recipe IDs by pattern"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Pass a JavaScript regular expression as the value of `id`.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	console.info(event.countRecipes({ id: /^minecraft:glass$/ }))
})
```

## What it does

Logs `1`. The start and end anchors make the pattern match the exact `minecraft:glass` ID.
