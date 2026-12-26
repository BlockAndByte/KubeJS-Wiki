---
title: Choose a loot count format
topic_id: addon.lootjs.lootjs-count-inputs
kind: guide
addon_id: lootjs
folders:
  - server_scripts
examples:
  - addon.lootjs.lootjs-count-inputs.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Compare three ways to set the size of a loot stack.

## Syntax

`LootEntry.of(value).setCount(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `of.value` | `'minecraft:emerald'` | Item supplied by this loot entry. |
| `setCount.value` | `2` | New number of items in the stack. |

`.setCount(value)` accepts a fixed number, a two-element range or an object with `min` and `max`. Equal limits give a fixed count.

## Example

```javascript
// Add three different stacks to a starting bonus chest.
LootJS.modifiers(event => {
	// Use a fixed count, an array, and a map with equal bounds.
	event.addTableModifier('minecraft:chests/spawn_bonus_chest')
		.addLoot(LootEntry.of('minecraft:emerald').setCount(2))
		.addLoot(LootEntry.of('minecraft:diamond').setCount([3, 3]))
		.addLoot(LootEntry.of('minecraft:gold_ingot').setCount({ min: 4, max: 4 }))
})
```

## What it does

The bonus chest roll delivered two emeralds, three diamonds and four gold ingots. The matching lower and upper bounds make each count predictable.

## Loot entry counts

For a stick entry, a plain number set the count directly. Equal endpoints of eight produced eight sticks. A binomial count with fourteen trials and probability one produced fourteen. Probability zero produced zero.

## Issues

> Passing the result of `NumberProvider.constant`, `NumberProvider.uniform`, or `NumberProvider.binomial` into `setCount` raised a conversion error in this build. Use a number or one of the literal range formats above. Those ranges do not reproduce a binomial distribution.
