---
title: "Create a lava stack"
topic_id: core.server.lava
kind: guide
folders:
  - server_scripts
examples:
  - core.server.lava.example1
---

Look for `CORE1201 lava` in the log.

Save this in `kubejs/server_scripts/lava.js`. Start the server.

```javascript
// Create a lava stack.
ServerEvents.loaded(event => {
	const water = Fluid.water()
	const small = Fluid.water(250)
	// Pass the fluid and amount in millibuckets.
	const tagged = Fluid.of('minecraft:water', 500, { test: 7 })
	const clone = water.copy()
	clone.amount = 125
	// Pass the fluid and amount in millibuckets.
	const named = Fluid.of('minecraft:lava', { hot: 1 })
	console.info(
		'CORE1201 lava amount ' +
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
		'CORE1201 lava id ' +
			[
				water.id,
				Fluid.getId(Fluid.getType('minecraft:lava')),
				Fluid.of('minecraft:lava').id
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 lava tag ' +
			[
				tagged.nbt.test,
				named.nbt.hot,
				water.hasTag('minecraft:water'),
				water.hasTag('minecraft:lava')
			].join('/') +
			' END'
	)
})
```

## What it does

The no-argument call `Fluid.lava()` returned 1,000 mB. Passing 600 returned 600 mB.
