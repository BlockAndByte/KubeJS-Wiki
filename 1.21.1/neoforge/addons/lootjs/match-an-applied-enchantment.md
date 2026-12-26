---
title: "Match an enchantment with or without a level"
topic_id: addon.lootjs.match-an-applied-enchantment
kind: guide
addon_id: lootjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.lootjs.match-an-applied-enchantment.example1
---

Choose the form that fits your script. Run the examples separately.

## Match an applied enchantment

Requires [LootJS 1.21.1-3.7.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/lootjs_match-an-applied-enchantment.js`. Restart Minecraft.

### Syntax

`ItemFilter.hasEnchantment(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:fortune'` | Enchantment whose level should be applied or tested. |

`ItemFilter.hasEnchantment(id)` tests an applied enchantment. `hasStoredEnchantment(id)` checks the enchantments stored in a book.

### Example

```javascript
// Check whether the held item has Fortune.
PlayerEvents.loggedIn(event => {
	// Match an applied enchantment at any level.
	const fortune = ItemFilter.hasEnchantment('minecraft:fortune')
	console.info('Holding Fortune: ' + fortune.test(event.player.mainHandItem))
})
```

### What it does

The applied filter matched a Fortune II pickaxe and rejected the book. The stored filter matched the book and rejected the pickaxe. Neither matched a stick. A separate head slot group check returned false for both a vanilla diamond helmet and a stick.

## Check a tool for Fortune II

Requires [LootJS 1.21.1-3.7.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/lootjs_check-a-tool-for-fortune-ii.js`. Restart Minecraft.

### Syntax

`ItemFilter.hasEnchantment(id, level)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:fortune'` | Enchantment whose level should be applied or tested. |
| `level` | `2` | Minimum enchantment level the stack must have to match. |

`fortune.test(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `event.player.mainHandItem` | Item stack to use. |

`ItemFilter.hasEnchantment(id, level)` builds an item filter. `test(stack)` checks the supplied item.

### Example

```javascript
// Check a tool for Fortune II when a player logs in.
PlayerEvents.loggedIn(event => {
	// Supply the enchantment ID and required level.
	const fortune = ItemFilter.hasEnchantment('minecraft:fortune', 2)
	console.info('Fortune II equipped: ' + fortune.test(event.player.mainHandItem))
})
```

### What it does

An empty hand returned false. A diamond pickaxe with Fortune II returned true.

### Issues

> `Predicates.lookup()` returned null inside the loot modifier event. Both `Predicates.enchantment(id)` and `Predicates.enchantment(id, level)` failed during lookup. The item filter above worked with the same enchantment.
