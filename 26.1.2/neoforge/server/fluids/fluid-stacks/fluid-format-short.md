---
title: Check the minimum fluid quantity
topic_id: core.server.fluid-format-short
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fluid-format-short.example
section: Server scripts
related:
  - core.server.compare-fluid-stacks
  - core.server.fluid-copy
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`parsed.orThrow.test(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `Fluid.water(499)` | Item stack to use. |

Call `parsed.orThrow.test(stack)` with water stacks just below and exactly at the required amount.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the sized ingredient of string result in parsed.
	const parsed = Fluid.sizedIngredientOfString('500x minecraft:water')
	console.info(
		'fluid-format-short ' +
			(parsed.orThrow.test(Fluid.water(499)) +
				' / ' +
				parsed.orThrow.test(Fluid.water(500)))
	)
})
```

## What it does

The 500 mB ingredient rejects 499 mB of water and accepts 500 mB.
