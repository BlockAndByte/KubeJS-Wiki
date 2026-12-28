---
title: Remove loot by index
topic_id: addon.lootjs.lootjs-index
kind: guide
addon_id: lootjs
folders:
  - server_scripts
examples:
  - addon.lootjs.lootjs-index.example
section: Advanced Hackery
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Select the integer version of `remove` explicitly when editing a group of loot entries.

## Syntax

`group.getEntries()['remove(int)'](index)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `index` | `1` | Position in the collection. |

`group.getEntries()['remove(int)'](index)` selects the integer overload. Index 1 removes the second entry.

## Example

```javascript
// Add a group of items to the starting bonus chest.
LootJS.modifiers(event => {
	// Start with three entries in a fixed order.
	// Entry, second entry, third entry.
	let group = LootEntry.group('minecraft:emerald', 'minecraft:gold_ingot', 'minecraft:diamond_hoe')

	// Use the integer overload to remove the second entry.
	group.getEntries()['remove(int)'](1)
	// Add the remaining entries to the chest.
	event.addTableModifier('minecraft:chests/spawn_bonus_chest').addLoot(group)
})
```

## What it does

The chest roll included one emerald and one diamond hoe. It contained no gold ingot. Positions start at zero, so index 1 removes the second entry.

A plain `remove(1)` tried to interpret the number as a resource filter. To remove every matching item regardless of position, use `group.getEntries().removeItem('minecraft:gold_ingot')`. In a separate four-entry group with two gold ingots, that call removed both.
