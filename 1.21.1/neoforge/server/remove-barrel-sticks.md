---
title: "Remove sticks from a barrel"
topic_id: core.server.remove-barrel-sticks
kind: guide
folders:
  - server_scripts
examples:
  - core.server.remove-barrel-sticks.example1
---

**This example deletes every stick in a barrel when you right-click it with a diamond hoe.** Try it on a test barrel.

Save this in `kubejs/server_scripts/remove-barrel-sticks.js`. Restart Minecraft and open a world.

## Syntax

`inventory.setStackInSlot(slot, stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `slot` | `slot` | The current slot number, starting at zero. |
| `stack` | `Item.empty` | An empty stack replaces all the sticks in this slot. |

## Example

```javascript
// Check the barrel when a player right-clicks it.
BlockEvents.rightClicked('minecraft:barrel', event => {
	if (event.item.id != 'minecraft:diamond_hoe') return

	// Read the barrel inventory and visit only valid slot numbers.
	const inventory = event.block.inventory
	for (let slot = 0; slot < inventory.slots; slot++) {
		if (inventory.getStackInSlot(slot).id == 'minecraft:stick') {
			// Replace this slot’s stack with an empty stack.
			inventory.setStackInSlot(slot, Item.empty)
		}
	}
	// Keep the barrel menu closed for this interaction.
	event.cancel()
})
```

## What it does

Right-clicking with a diamond hoe removed the sticks in the first and last slots. The four pieces of coal stayed in the barrel and the menu stayed closed. An iron hoe left the contents unchanged.

## Issues

> On build 381, both `inventory.clear()` and `inventory.clear('minecraft:stick')` tried to access slot 27 in a barrel with slots 0 through 26. Both calls threw an exception before removing anything. Use `slot < inventory.slots` as shown above. The same error did not occur in the player inventory checks.

## Related tasks

- [Cancel farmland trampling](cancel-trampling.md)
