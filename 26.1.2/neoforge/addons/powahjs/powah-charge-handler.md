---
title: Add the held stack to a charging event
check_scope: Direct event dispatch
topic_id: addon.powahjs.powah-charge-handler
kind: guide
addon_id: powahjs
folders:
  - server_scripts
examples:
  - addon.powahjs.powah-charge-handler.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Offer the nonempty main hand stack as an additional charging source.

## Syntax

`PowahEvents.chargeableItems(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `PowahEvents.chargeableItems` fires. |

`event.addStack(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `stack` | Item stack to use. |

`event.addStack(stack)` Offer the held item to the charging queue.

## Example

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
