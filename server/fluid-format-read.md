---
layout: wiki
title: "Read a fluid ingredient from a string reader"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the StringReader Java class.
	const Reader = Java.loadClass('com.mojang.brigadier.StringReader')
	// Create the reader object used below.
	const reader = new Reader('250x minecraft:water')
	console.info(
		'fluid-format-read ' +
			Fluid.readSizedIngredient(reader).getOrThrow().toNestedJson().toString()
	)
})
```

## What it does

Parses a reader containing `250x minecraft:water`. Unwraps the successful result before serializing 250 mB of water.
