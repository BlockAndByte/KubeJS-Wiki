---
layout: wiki
title: "Build a bounded double component"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Load the NumberComponent Java class.
	const Numbers = Java.loadClass('dev.latvian.mods.kubejs.recipe.component.NumberComponent')
	// Store the double range result in range.
	const range = Numbers.doubleRange(1, 64)
	console.info('recipe-part-double ' + (range.min() + ' / ' + range.max()))
})
```

## What it does

The minimum and maximum on this numeric component are 1 and 64. This example only inspects the bounds.
