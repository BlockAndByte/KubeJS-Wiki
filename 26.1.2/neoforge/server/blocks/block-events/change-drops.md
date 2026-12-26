---
title: Change block drops and experience
topic_id: core.server.change-drops
kind: guide
folders:
  - server_scripts
examples:
  - core.server.change-drops.example
section: Server scripts
related:
  - core.server.cancel-a-block-left-click
  - core.server.cancel-block-drops
  - core.server.pick-block
  - core.server.detector-off
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`BlockEvents.drops(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:coal_ore'` | Block whose drops reach this listener. |
| `callback` | `event => { … }` | Runs when `BlockEvents.drops` fires. |

`event.containsItem(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:coal'` | Value to check with `containsItem`. |

Check for coal before calling `removeItem`. After `addItem`, compare the number of item entities with the original count before increasing XP.

## Example

```javascript
// Handle BlockEvents.drops with the callback below.
// Filter, event handler.
BlockEvents.drops('minecraft:coal_ore', event => {
	if (!event.entity || !event.level || event.block.id !== 'minecraft:coal_ore')
		return
	if (event.tool.id !== 'minecraft:iron_pickaxe') return
	if (!event.containsItem('minecraft:coal')) return
	// Save the original XP reward.
	const oldXp = event.xp
	// Count the drops before changing them.
	const count = event.items.size()
	// Remove the coal from the drops.
	event.removeItem('minecraft:coal')
	// Drop a diamond hoe in its place.
	event.addItem('minecraft:diamond_hoe')
	if (!event.containsItem('minecraft:coal') && event.itemEntities.size() === count) {
		// Add two points to the original XP reward.
		event.xp = oldXp + 2
	}
})
```

## What it does

If coal ore drops coal when mined with an iron pickaxe, the script removes coal, adds a diamond hoe and adds two XP when the item entity count stays the same. In the tested event, one coal became one hoe and XP increased from one to three. A stone pickaxe left the coal and XP unchanged.

`getItems()` returns the stacks. `getItemEntities()` returns the dropped entities. The count here measures entries, not the number of items within each stack.
