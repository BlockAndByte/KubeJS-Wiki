---
title: Build a bounded double component
topic_id: core.server.recipe-part-double
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-part-double.example
section: Server scripts
related:
  - core.server.recipe-part-single
  - core.server.recipe-part-either-list
  - core.server.recipe-part-float
  - core.server.recipe-part-int
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Numbers.doubleRange(min, max)` takes the lower bound first. Read back the bounds with `min()` and `max()`.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Load the NumberComponent Java class.
	const Numbers = Java.loadClass('dev.latvian.mods.kubejs.recipe.component.NumberComponent')
	// Store the double range result in range.
	// Min, max.
	const range = Numbers.doubleRange(1, 64)
	console.info('recipe-part-double ' + (range.min() + ' / ' + range.max()))
})
```

## What it does

The minimum and maximum on this numeric component are 1 and 64. This example only inspects the bounds.
