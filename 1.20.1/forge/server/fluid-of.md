---
title: "Create a fluid stack"
topic_id: core.server.fluid-of
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fluid-of.example1
---

Look for `fluid-of` in the log.

Save this in `kubejs/server_scripts/fluid-of.js`. Start the server.

## Syntax

`Fluid.of(id, amount, nbt)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:water'` | Identifier of the fluid. |
| `amount` | `500` | Volume of fluid in millibuckets. |
| `nbt` | `{ test: 7 }` | NBT data to apply. |

`Fluid.of(id, nbt)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:lava'` | Fluid identifier. |
| `nbt` | `{ hot: 1 }` | Tag data for the stack when no volume is supplied. |

`Fluid.of(id, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:water'` | Fluid to put in the stack. |
| `amount` | `90` | Volume in millibuckets. |

`Fluid.of(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:lava'` | Fluid used to create the stack. |

`Fluid.of(id, amount, nbt)` takes the fluid ID, volume in millibuckets and tag data. The lava example also passes a tag as the second argument.

## Example

```javascript
// Create a fluid stack.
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
	// Pass the fluid and amount in millibuckets.
	const named = Fluid.of('minecraft:lava', { hot: 1 })
	console.info(
		'fluid-of amount ' +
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
		'fluid-of id ' +
			[
				water.id,
				Fluid.getId(Fluid.getType('minecraft:lava')),
				Fluid.of('minecraft:lava').id
			].join('/')
	)
	console.info(
		'fluid-of tag ' +
			[
				tagged.nbt.test,
				named.nbt.hot,
				water.hasTag('minecraft:water'),
				water.hasTag('minecraft:lava')
			].join('/')
	)
})
```

## What it does

Use `Fluid.of('minecraft:water', 500, {test: 7})` for a 500 mB stack with a data field. The ID alone, ID with amount and ID with NBT also resolved. When you pass an existing stack, `Fluid.of` can change it in place. Adding NBT changed the original, and passing 500 as the amount resized the same stack to 500 mB. Use `Fluid.of(original.copy(), 750, {rank: 7})` to keep the original unchanged. The Java helper `FluidStackJS.of` also reused an existing stack and accepted `minecraft:water 125` for 125 mB.
