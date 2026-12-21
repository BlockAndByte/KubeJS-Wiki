---
title: Build a bounded int component
topic_id: core.server.recipe-part-int
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-part-int.example
section: Server scripts
related:
  - core.server.recipe-part-double
  - core.server.recipe-part-float
  - core.server.recipe-part-long
  - core.server.recipe-part-conditional
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Numbers.intRange(min, max)` takes the lower bound first. Read back the bounds with `min()` and `max()`.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Load the NumberComponent Java class.
	const Numbers = Java.loadClass('dev.latvian.mods.kubejs.recipe.component.NumberComponent')
	// Store the int range result in range.
	// Min, max.
	const range = Numbers.intRange(1, 64)
	console.info('recipe-part-int ' + (range.min() + ' / ' + range.max()))
})
```

## What it does

The minimum and maximum on this numeric component are 1 and 64. This example only inspects the bounds.
