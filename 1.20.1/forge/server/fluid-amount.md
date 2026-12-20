---
title: "Change a fluid quantity"
topic_id: core.server.fluid-amount
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fluid-amount.example1
---

Look for `CORE1201 fluid-amount` in the log.

Save this in `kubejs/server_scripts/fluid-amount.js`. Start the server.

```javascript
// Change a fluid quantity.
ServerEvents.loaded(event => {
	const water = Fluid.water()
	const small = Fluid.water(250)
	// Pass the fluid and amount in millibuckets.
	const tagged = Fluid.of('minecraft:water', 500, { test: 7 })
	const clone = water.copy()
	clone.amount = 125
	console.info(
		'CORE1201 fluid-amount amount ' +
			[
				water.amount,
				small.amount,
				Fluid.lava().amount,
				Fluid.lava(600).amount,
				clone.amount,
				tagged.amount,
				// Pass the fluid and amount in millibuckets.
				Fluid.of('minecraft:water', 90).amount
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 fluid-amount copy ' +
			[
				small.withAmount(400).amount,
				small.amount,
				small.withAmount(0).isEmpty(),
				small.withNBT({ x: 1 }).nbt.x
			].join('/') +
			' END'
	)
})
```

## What it does

Calling `withAmount(400)` on 250 mB of water returned a 400 mB stack. The original stayed at 250. A zero amount produced an empty stack. When replacing 1,000 mB of water using a 250 mB lava stack, both `replaceInput` and `replaceOutput` returned new lava stacks containing 1,000 mB. Neither source stack changed.
