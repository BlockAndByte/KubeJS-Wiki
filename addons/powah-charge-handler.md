---
layout: wiki
title: "Add the held stack to a charging event"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Offer the nonempty main hand stack as an additional charging source.

```javascript
// Add the stack only when the player holds an item.
PowahEvents.chargeableItems(event => {
	// Read the current main hand.
	const stack = event.player.mainHandItem
	if (stack.empty) return
	// Offer the held item to the charging queue.
	event.addStack(stack)
	console.info('Held stack offered')
})
```

## What it does

A manually posted event gained one source while the player held a diamond hoe. An empty hand contributed none. The source list alone does not prove an energy transfer.
