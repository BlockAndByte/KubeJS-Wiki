---
title: Build a bounded float component
topic_id: core.server.recipe-part-float
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-part-float.example
section: Server scripts
related:
  - core.server.recipe-part-either-list
  - core.server.recipe-part-double
  - core.server.recipe-part-int
  - core.server.recipe-part-long
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Numbers.floatRange(min, max)` takes the lower bound first. Read back the bounds with `min()` and `max()`.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Load the NumberComponent Java class.
	const Numbers = Java.loadClass('dev.latvian.mods.kubejs.recipe.component.NumberComponent')
	// Store the float range result in range.
	// Min, max.
	const range = Numbers.floatRange(1, 64)
	console.info('recipe-part-float ' + (range.min() + ' / ' + range.max()))
})
```

## What it does

The minimum and maximum on this numeric component are 1 and 64. This example only inspects the bounds.
