---
title: "Set a trade item count"
topic_id: addon.morejs.set-a-trade-item-count
kind: guide
addon_id: morejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.morejs.set-a-trade-item-count.example1
---

Requires [MoreJS 1.21.1-0.16.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/morejs_set-a-trade-item-count.js`. Restart Minecraft.

## Syntax

`TradeItem.of(stack, count)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `'minecraft:emerald'` | Item stack to use. |
| `count` | `4` | Fixed number of items in this trade stack. |

`TradeItem.of(stack)` uses the supplied stack. `TradeItem.of(stack, count)` sets a fixed quantity. `TradeItem.of(stack, minimum, maximum)` supplies a range.

## Example

```javascript
// Inspect a trade item when the server starts.
ServerEvents.loaded(event => {
	// Use emeralds and set the fixed trade count to four.
	const payment = TradeItem.of('minecraft:emerald', 4)
	console.info('Payment: ' + payment.itemStack.id)
})
```

## What it does

The fixed trade item produced a stack and a cost of four emeralds. Sixteen stacks generated with bounds 2 and 5 stayed in that range. Creating a trade item alone does not add an offer to a villager.
