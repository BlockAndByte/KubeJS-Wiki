---
title: Read a fluid ingredient from a string reader
topic_id: core.server.fluid-format-read
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fluid-format-read.example
section: Server scripts
related:
  - core.server.fluid-parse-units
  - core.server.fluid-holder
  - core.server.fluid-format-decode
  - core.server.fluid-read-token
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Fluid.readSizedIngredient(reader)` reads a quantity and fluid ID from a Brigadier string reader.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the StringReader Java class.
	const Reader = Java.loadClass('com.mojang.brigadier.StringReader')
	// Create the reader object used below.
	const reader = new Reader('250x minecraft:water')
	console.info(
		'fluid-format-read ' +
			Fluid.readSizedIngredient(reader).orThrow.toNestedJson().toString()
	)
})
```

## What it does

Parses a reader containing `250x minecraft:water`. Unwraps the successful result before serializing 250 mB of water.
