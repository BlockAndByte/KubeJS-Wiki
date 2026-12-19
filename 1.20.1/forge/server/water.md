---
title: "Create a water stack"
topic_id: core.server.water
kind: guide
folders:
  - server_scripts
examples:
  - core.server.water.example1
---

Look for `CORE1201 water` in the log.

Save this in `kubejs/server_scripts/water.js`. Start the server.

```javascript
// Create a water stack.
ServerEvents.loaded(event => {
	const water = Fluid.water()
	const small = Fluid.water(250)
	// Pass the fluid and amount in millibuckets.
	const tagged = Fluid.of('minecraft:water', 500, { test: 7 })
	const clone = water.copy()
	clone.amount = 125
	console.info(
		'CORE1201 water amount ' +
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
		'CORE1201 water id ' +
			[
				water.id,
				Fluid.getId(Fluid.getType('minecraft:lava')),
				Fluid.of('minecraft:lava').id
			].join('/') +
			' END'
	)
})
```

## What it does

The no-argument call `Fluid.water()` returned 1,000 mB. The amount in `Fluid.water(250)` set the stack to 250 mB.
