---
title: "Build a fixed trade cost"
topic_id: addon.morejs.build-a-fixed-trade-cost
kind: guide
addon_id: morejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.morejs.build-a-fixed-trade-cost.example1
---

Requires [MoreJS 1.21.1-0.16.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/morejs_build-a-fixed-trade-cost.js`. Restart Minecraft.

## Syntax

`new TradeItem(stack, range)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `Item.of('minecraft:emerald', 3)` | Item stack to use. |
| `range` | `null` | Count range for the trade item. Pass null to keep the stack count fixed. |

`new TradeItem(stack, range)` accepts an item stack and a count range. Use `null` for a fixed stack.

## Example

```javascript
// Inspect a trade cost when the server loads.
ServerEvents.loaded(event => {
	// Supply a stack of three emeralds and no random count range.
	const cost = new TradeItem(Item.of('minecraft:emerald', 3), null)
	console.info('Emeralds: ' + cost.itemStack.count)
})
```

## What it does

The generated stack contained three emeralds. This example only creates a trade cost.
