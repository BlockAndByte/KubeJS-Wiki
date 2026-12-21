---
title: Test a fluid ingredient
topic_id: core.server.fluid-test
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fluid-test.example
section: Server scripts
related:
  - core.server.fluid-codec
  - core.server.fluid-sized
  - core.server.fluid-format-water-test
  - core.server.fluid-fractions
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Fluid.ingredientOf(id)` creates the ingredient. Pass each stack to `.test(stack)` to check whether it matches.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the ingredient of result in water.
	const water = Fluid.ingredientOf('minecraft:water')
	console.info('fluid-test ' + (water.test(Fluid.water()) + ' ' + water.test(Fluid.lava())))
})
```

## What it does

The ingredient accepts water and rejects lava.
