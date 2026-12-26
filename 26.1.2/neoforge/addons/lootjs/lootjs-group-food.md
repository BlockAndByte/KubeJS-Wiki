---
title: Repeat a loot action when food is present
topic_id: addon.lootjs.lootjs-group-food
kind: guide
addon_id: lootjs
folders:
  - server_scripts
examples:
  - addon.lootjs.lootjs-group-food.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Add two diamonds to a starting bonus chest using a group of loot actions.

## Syntax

`group.containsLoot(filter, requireAll)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `ItemFilter.EDIBLE` | Limits which entries the call affects. |
| `requireAll` | `false` | Controls whether all supplied loot conditions must match. |

`group.containsLoot(filter, requireAll)` checks the current roll. With false, one edible stack is enough to enable the two group rolls.

## Example

```javascript
// Give the starting bonus chest a food bonus.
LootJS.modifiers(event => {
	// Add an apple so every roll has at least one edible item.
	event.addTableModifier('minecraft:chests/spawn_bonus_chest')
		.addLoot('minecraft:apple')
		.group(group => {
			// Require at least one edible stack in the chest.
			// Filter, exact.
			group.containsLoot(ItemFilter.EDIBLE, false)
			// Add one diamond on each of two rolls.
			group.rolls(2).addLoot('minecraft:diamond')
		})
})
```

## What it does

The chest contained at least one apple and two diamonds. With `false`, one edible stack is enough. With `true`, every stack must be edible. A separate check with an apple and a stick passed only with `false`.
