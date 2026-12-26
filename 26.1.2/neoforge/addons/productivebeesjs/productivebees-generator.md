---
title: Fuel a honey generator with water
topic_id: addon.productivebeesjs.productivebees-generator
kind: guide
addon_id: productivebeesjs
folders:
  - server_scripts
examples:
  - addon.productivebeesjs.productivebees-generator.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

This server script adds a water bucket as fuel and sets a custom energy rate for water.

## Syntax

`event.addFluid(fluid, energyPerTick, fluidPerTick)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `fluid` | `'minecraft:water'` | Fluid to use. |
| `energyPerTick` | `20` | Energy generated each tick. |
| `fluidPerTick` | `2` | Fluid consumed each tick. |

`event.addItem(item, fluid, amount, remainder)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:water_bucket'` | Item or stack to use. |
| `fluid` | `'minecraft:water'` | Fluid to use. |
| `amount` | `1000` | Quantity to apply. |
| `remainder` | `'minecraft:bucket'` | Item returned after the fuel is used. |

`event.addFluid(fluid, energyPerTick, fluidPerTick)` sets the rates in FE and mB. `event.addItem(item, fluid, amount, remainder)` specifies the filled bucket, fluid ID, volume and returned container.

## Example

```javascript
// Allow water buckets to fuel the honey generator.
ProductiveBeesEvents.registerGeneratorFuels(event => {
	// Set the rate to 20 FE for every 2 mB of water per tick.
	// Fluid, energy per tick, fluid per tick.
	event.addFluid('minecraft:water', 20, 2)

	// Empty the bucket into the tank and return an empty bucket.
	// Item, fluid, amount, remainder.
	event.addItem('minecraft:water_bucket', 'minecraft:water', 1000, 'minecraft:bucket')
})
```

## What it does

The bucket supplied 1,000 mB and returned an empty bucket. The unupgraded generator processed fuel every ten ticks. It consumed 20 mB and stored 200 FE in the first interval. A blocked return slot prevented the bucket from emptying.
