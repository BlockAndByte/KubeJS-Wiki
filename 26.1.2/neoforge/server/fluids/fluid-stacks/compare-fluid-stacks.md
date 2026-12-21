---
title: Compare fluid stacks
topic_id: core.server.compare-fluid-stacks
kind: guide
folders:
  - server_scripts
examples:
  - core.server.compare-fluid-stacks.example
section: Server scripts
related:
  - core.server.fluid-format-short
  - core.server.fluid-copy
  - core.server.fluid-copy-amount
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click light blue concrete with your main hand. Check the three comparison lines in the server log.

## Syntax

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:light_blue_concrete'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

## Example

```javascript
// Run the check when a player uses light blue concrete.
// Match minecraft:light_blue_concrete, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:light_blue_concrete', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Compare water stacks with different amounts.
	const cup = Fluid.water(250)
	// Use a full bucket to test whether the amount affects equality.
	const bucket = Fluid.water(1000)
	// Give a third stack a custom name.
	// Fluid ID, amount in mB, components.
	const spring = Fluid.of('minecraft:water', 250, { 'minecraft:custom_name': 'Spring Water' })
	console.info('RESULT fluidcompare.ids ' + [cup == 'water', spring == 'minecraft:water', cup == 'minecraft:lava'].join('/'))
	console.info('RESULT fluidcompare.stacks ' + [cup == bucket, cup == spring, cup == Fluid.lava(250)].join('/'))
	console.info('RESULT fluidcompare.amount ' + [cup.getAmount(), bucket.getAmount()].join('/'))
})
```

## What it does

The `==` operator matches a water stack against the short ID `water` and a named stack against `minecraft:water`. Comparing two stacks ignores the difference between 250 and 1000 units of water. Giving one stack a custom name makes the comparison false. Water and lava also compare unequal.
