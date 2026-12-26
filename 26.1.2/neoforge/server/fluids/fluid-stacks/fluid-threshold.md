---
title: Require a minimum amount of water
topic_id: core.server.fluid-threshold
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fluid-threshold.example
section: Server scripts
related:
  - core.server.fluid-format-decode
  - core.server.fluid-sized
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click tuff with your main hand and check the server log.

## Syntax

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:tuff'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`Fluid.water(amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `amount` | `249` | Amount of fluid to include. |

`1B/4x` specifies one quarter of a bucket. The example tests water on either side of the minimum and lava at the minimum.

## Example

```javascript
// Run the example when a player right-clicks tuff.
// Match minecraft:tuff, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:tuff', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Require one quarter of a bucket of water.
	const sized = Fluid.sizedIngredientOfString('1B/4x minecraft:water').orThrow
	console.info('RESULT fluidlimits.threshold ' + [Fluid.water(249),Fluid.water(250),Fluid.water(251),Fluid.lava(250)].map(s => sized.test(s)).join('/'))
})
```

## What it does

The results are `false/true/true/false`. The ingredient accepts 250 and 251 units of water. It rejects 249 units and an equal volume of lava.
