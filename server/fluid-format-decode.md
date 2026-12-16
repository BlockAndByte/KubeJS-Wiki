---
layout: wiki
title: "Read a parsed fluid amount"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the sized ingredient of string result in parsed.
	const parsed = Fluid.sizedIngredientOfString('500x minecraft:water')
	console.info('fluid-format-decode ' + parsed.getOrThrow().toNestedJson().toString())
})
```

## What it does

Converts a successful parse to JSON. The ingredient is water and the amount is 500 mB.
