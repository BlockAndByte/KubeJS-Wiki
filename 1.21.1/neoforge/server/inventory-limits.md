---
title: "Check player inventory slot limits"
topic_id: core.server.inventory-limits
kind: guide
folders:
  - server_scripts
examples:
  - core.server.inventory-limits.example1
---

Save this in `kubejs/server_scripts/inventory-limits.js`. Restart Minecraft and open a world.

## Syntax

`inventory.getSlotLimit(slot)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `slot` | `0` | Slot whose maximum stack size is requested. |

Slot 0 is the first position in the inventory.

## Example

```javascript
// Compare slot and item limits when a player joins.
PlayerEvents.loggedIn(event => {
	// Read the inventory without changing its contents.
	const inventory = event.player.inventory

	// Create a diamond hoe in memory to check its stack size.
	const stack = Item.of('minecraft:diamond_hoe')

	console.info('Player slots ' + inventory.slots)
	console.info('First slot limit ' + inventory.getSlotLimit(0))

	// Check whether slot zero accepts this stack.
	console.info('Accepts hoe ' + inventory.isItemValid(0, stack))
	console.info('Hoe limit ' + stack.maxStackSize)
})
```

## What it does

The log compares the first slot’s capacity with a diamond hoe’s stack size. The inventory is unchanged.

A slot can report a higher limit than the item you want to put in it. For example, the first player inventory slot reported 99, but stone stacks to 64 and a diamond hoe stacks to 1.

## Related calls

| Expression | What it tells you |
| --- | --- |
| `player.inventory.slots` | The number of slots. In the test inventory, the 41 slots ran from 0 through 40. |
| `player.inventory.getSlotLimit(0)` | The limit for slot 0. Slot 40 also reported 99. |
| `player.inventory.isItemValid(0, stack)` | Whether slot 0 accepts the item. A diamond hoe passed this check. |
| `stack.maxStackSize` | How many items can form a single stack. |

Check what the slot already holds before deciding how many more items will fit.
