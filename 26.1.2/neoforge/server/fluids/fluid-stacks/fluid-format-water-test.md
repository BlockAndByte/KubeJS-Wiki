---
title: Test parsed water against lava
topic_id: core.server.fluid-format-water-test
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fluid-format-water-test.example
section: Server scripts
related:
  - core.server.fluid-sized
  - core.server.fluid-test
  - core.server.fluid-fractions
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`parsed.orThrow.test(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `Fluid.water(500)` | Item stack to use. |

Use `parsed.orThrow.test(stack)` to compare water and lava stacks of the same size.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the ingredient of string result in parsed.
	const parsed = Fluid.ingredientOfString('minecraft:water')
	console.info(
		'fluid-format-water-test ' +
			(parsed.orThrow.test(Fluid.water(500)) +
				' / ' +
				parsed.orThrow.test(Fluid.lava(500)))
	)
})
```

## What it does

The parsed ingredient accepts 500 mB of water and rejects the same amount of lava.
