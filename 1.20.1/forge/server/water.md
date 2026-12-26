---
title: "Create a water stack"
topic_id: core.server.water
kind: guide
folders:
  - server_scripts
examples:
  - core.server.water.example1
---

Look for `water` in the log.

Save this in `kubejs/server_scripts/water.js`. Start the server.

## Syntax

`Fluid.water()`

`Fluid.water(amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `amount` | `250` | Amount of fluid to include. |

`Fluid.water(amount)` takes millibuckets. Omit the amount for one bucket.

## Example

```javascript
// Create a water stack.
ServerEvents.loaded(event => {
	// Start with one bucket of water.
	const water = Fluid.water()
	// Prepare 250 mB of water.
	const small = Fluid.water(250)
	// Pass the fluid and amount in millibuckets.
	const tagged = Fluid.of('minecraft:water', 500, { test: 7 })
	// Copy the stack before changing its volume.
	const clone = water.copy()
	clone.amount = 125
	console.info(
		'water amount ' +
			[
				water.amount,
				small.amount,
				Fluid.lava().amount,
				Fluid.lava(600).amount,
				clone.amount,
				tagged.amount,
				// Pass the fluid and amount in millibuckets.
				Fluid.of('minecraft:water', 90).amount
			].join('/')
	)
	console.info(
		'water id ' +
			[
				water.id,
				Fluid.getId(Fluid.getType('minecraft:lava')),
				Fluid.of('minecraft:lava').id
			].join('/')
	)
})
```

## What it does

The no-argument call `Fluid.water()` returned 1,000 mB. The amount in `Fluid.water(250)` set the stack to 250 mB.
