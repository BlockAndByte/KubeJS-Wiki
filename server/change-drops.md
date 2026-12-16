---
layout: wiki
title: "Change block drops and experience"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle BlockEvents.drops with the callback below.
BlockEvents.drops('minecraft:coal_ore', event => {
	if (!event.getEntity() || !event.getLevel() || event.getBlock().id !== 'minecraft:coal_ore')
		return
	if (event.getTool().id !== 'minecraft:iron_pickaxe') return
	if (!event.containsItem('minecraft:coal')) return
	// Get old xp from this event.
	const oldXp = event.getXp()
	// Store the size result in count.
	const count = event.getItems().size()
	// Remove item using the values below.
	event.removeItem('minecraft:coal')
	// Add item using the values below.
	event.addItem('minecraft:diamond_hoe')
	if (!event.containsItem('minecraft:coal') && event.getItemEntities().size() === count) {
		// Set xp using the values below.
		event.setXp(oldXp + 2)
	}
})
```

## What it does

If coal ore drops coal when mined with an iron pickaxe, the script removes coal, adds a diamond hoe and adds two XP when the item entity count stays the same. In the tested event, one coal became one hoe and XP increased from one to three. A stone pickaxe left the coal and XP unchanged.

`getItems()` returns the stacks. `getItemEntities()` returns the dropped entities. The count here measures entries, not the number of items within each stack.
