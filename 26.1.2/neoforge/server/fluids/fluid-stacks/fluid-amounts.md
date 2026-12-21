---
title: Measure water and lava stacks
topic_id: core.server.fluid-amounts
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fluid-amounts.example
section: Server scripts
related:
  - core.server.fluid-filter
  - core.server.fluid-component-match
  - core.server.fluid-data
  - core.server.fluid-format-sized
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Fluid.water(amount)`, `Fluid.lava(amount)` and `Fluid.of(id, amount)` use millibuckets. The example also checks the defaults.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'fluid-amounts ' +
			[
				Fluid.water(),
				Fluid.lava(),
				Fluid.water(250),
				Fluid.lava(500),
				Fluid.of('minecraft:water'),
				// Fluid ID, amount in mB.
				Fluid.of('minecraft:lava', 100)
			]
				.map(f => f.id + '=' + f.getAmount())
				.join(', ')
	)
})
```

## What it does

The default water and lava stacks contain 1,000 mB each. Pass an amount to either shortcut or to `Fluid.of` to change it.
