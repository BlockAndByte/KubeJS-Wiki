---
title: Remove one loot entry by position
topic_id: addon.lootjs.lootjs-list-removal
kind: guide
addon_id: lootjs
folders:
  - server_scripts
examples:
  - addon.lootjs.lootjs-list-removal.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Keep two entries from a group of three and add them to the bonus chest.

## Syntax

`cursor.next()`

`cursor.remove()`

Call `cursor.next()` to reach the target, then `cursor.remove()` to remove that entry. Two calls to `next` select the gold ingot.

## Example

```javascript
// Change the bonus chest when loot modifiers load.
LootJS.modifiers(event => {
	// Prepare three entries in a fixed order.
	// Entry, second entry, third entry.
	const group = LootEntry.group('minecraft:emerald', 'minecraft:gold_ingot', 'minecraft:diamond_hoe')
	// Advance to the second entry and remove only that entry.
	const cursor = group.getEntries().iterator()
	cursor.next()
	cursor.next()
	cursor.remove()
	// Add the remaining entries to the vanilla bonus chest.
	event.addTableModifier('minecraft:chests/spawn_bonus_chest').addLoot(group)
})
```

## What it does

The chest roll added one emerald and one diamond hoe. The gold ingot was removed before the group became part of the modifier. The iterator needs to reach the entry you want to remove first.

## Issues

> On a LootJS entry list, `remove(1)` tries to read the number as a resource filter and reports `Invalid resource location filter: 1.0`. Use the iterator above to remove a single entry by position. Calling `remove('minecraft:item')` instead removes every item entry.
