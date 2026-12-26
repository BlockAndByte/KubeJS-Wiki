---
title: "Build a villager trade before registering it"
topic_id: addon.morejs.build-a-villager-trade-before-registering-it
kind: guide
addon_id: morejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.morejs.build-a-villager-trade-before-registering-it.example1
---

Requires [MoreJS 1.21.1-0.16.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/morejs_build-a-villager-trade-before-registering-it.js`. Restart Minecraft.

## Syntax

`VillagerUtils.createSimpleTrade(inputs, output).maxUses(count)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `inputs` | `[cost]` | Stacks the buyer must supply. |
| `output` | `result` | Stack received by the buyer. |
| `count` | `8` | Number of uses before the trade is exhausted. |

`createSimpleTrade(inputs, output)` builds a trade from trade items. `maxUses(count)` limits uses before restocking.

## Example

```javascript
// Inspect a trade without editing the profession’s trade pool.
ServerEvents.loaded(event => {
	// Define one emerald as the cost.
	const cost = TradeItem.of('minecraft:emerald')
	// Define the item the villager sells.
	const result = TradeItem.of('minecraft:diamond_hoe')
	// Supply the input list and the output item.
	const trade = VillagerUtils.createSimpleTrade([cost], result).maxUses(8)
	console.info('Trade output: ' + trade.getOutput().itemStack.id)
})
```

## What it does

The builder returned the diamond hoe. A separate offer with two inputs retained its eight-use limit, six villager experience and 0.25 price multiplier. Its transform callback ran once and changed the special price adjustment to two.
