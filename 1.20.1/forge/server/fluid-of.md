---
title: "Create a fluid stack"
topic_id: core.server.fluid-of
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fluid-of.example1
---

Look for `CORE1201 fluid-of` in the log.

Save this in `kubejs/server_scripts/fluid-of.js`. Start the server.

```javascript
// Create a fluid stack.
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
		'CORE1201 fluid-of amount ' +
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
		'CORE1201 fluid-of id ' +
			[
				water.id,
				Fluid.getId(Fluid.getType('minecraft:lava')),
				Fluid.of('minecraft:lava').id
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 fluid-of tag ' +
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

Use `Fluid.of('minecraft:water', 500, {test: 7})` for a 500 mB stack with a data field. The ID alone, ID with amount and ID with NBT also resolved. When you pass an existing stack, `Fluid.of` can change it in place. Adding NBT changed the original, and passing 500 as the amount resized the same stack to 500 mB. Use `Fluid.of(original.copy(), 750, {rank: 7})` to keep the original unchanged. The Java helper `FluidStackJS.of` also reused an existing stack and accepted `minecraft:water 125` for 125 mB.
