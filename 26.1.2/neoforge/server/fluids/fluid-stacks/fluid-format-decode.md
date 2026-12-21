---
title: Read a parsed fluid amount
topic_id: core.server.fluid-format-decode
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fluid-format-decode.example
section: Server scripts
related:
  - core.server.fluid-holder
  - core.server.fluid-format-read
  - core.server.fluid-read-token
  - core.server.fluid-threshold
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`parsed.orThrow.toNestedJson()` serializes a successfully parsed sized ingredient.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the sized ingredient of string result in parsed.
	const parsed = Fluid.sizedIngredientOfString('500x minecraft:water')
	console.info('fluid-format-decode ' + parsed.orThrow.toNestedJson().toString())
})
```

## What it does

Converts a successful parse to JSON. The ingredient is water and the amount is 500 mB.
