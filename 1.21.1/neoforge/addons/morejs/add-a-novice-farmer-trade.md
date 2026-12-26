---
title: "Add a novice farmer trade"
topic_id: addon.morejs.add-a-novice-farmer-trade
kind: guide
addon_id: morejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.morejs.add-a-novice-farmer-trade.example1
---

Requires [MoreJS 1.21.1-0.16.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/morejs_add-a-novice-farmer-trade.js`. Restart Minecraft.

## Syntax

`event.addTrade(profession, level, payments, result)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `profession` | `'minecraft:farmer'` | Profession that offers the new trade. |
| `level` | `1` | Trading level or wandering trader offer pool that receives the new offer. |
| `payments` | `[TradeItem.of('minecraft:emerald')]` | Items required from the buyer. |
| `result` | `TradeItem.of('minecraft:bread', 6)` | Item stack received by the buyer. |

`TradeItem.of(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:emerald'` | Stack offered or requested in the trade. |

`TradeItem.of(item, count)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:bread'` | Item or stack to use. |
| `count` | `6` | Fixed number of items in this trade stack. |

`addTrade(profession, level, payments, result)` adds an offer to the selected list. `TradeItem.of(item, count)` specifies the quantity.

## Example

```javascript
// Add a trade to the novice farmer list.
MoreJS.villagerTrades(event => {
	// Read the novice farmer offers at level one.
	const offers = event.getTrades('minecraft:farmer', 1)
	const before = offers.size()
	// Pass the farmer profession, level one, the payment list and the result.
	event.addTrade('minecraft:farmer', 1, [TradeItem.of('minecraft:emerald')], TradeItem.of('minecraft:bread', 6))
	console.info('Offers added: ' + (offers.size() - before))
})
```

## What it does

The list grew by one entry for a payment of one emerald and a result of six bread. The check covers the offer list. Individual traders choose from that list.
