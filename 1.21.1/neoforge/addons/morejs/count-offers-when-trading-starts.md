---
title: "Count offers when trading starts"
topic_id: addon.morejs.count-offers-when-trading-starts
kind: guide
addon_id: morejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.morejs.count-offers-when-trading-starts.example1
---

Requires [MoreJS 1.21.1-0.16.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/morejs_count-offers-when-trading-starts.js`. Restart Minecraft.

## Syntax

`event.forEachOffers(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `(offer, index) => { … }` | Visits each trade offer in the list. |

`playerStartTrading` receives the player and merchant. `forEachOffers(callback)` passes an offer and its index to the callback.

## Example

```javascript
// Count offers when a trading session starts.
MoreJS.playerStartTrading(event => {
	let count = 0
	// Receive the offer and its list index.
	event.forEachOffers((offer, index) => {
		count++
	})
	console.info('Has offers: ' + (count > 0))
})
```

## What it does

The callback visited every offer in a farmer’s list. The player and merchant matched the two participants.
