---
title: "Match an applied enchantment"
topic_id: addon.lootjs.match-an-applied-enchantment
kind: guide
addon_id: lootjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.lootjs.match-an-applied-enchantment.example1
---

Requires [LootJS 1.21.1-3.7.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/lootjs_match-an-applied-enchantment.js`. Restart Minecraft.

## Syntax

`ItemFilter.hasEnchantment(id)` tests an applied enchantment. `hasStoredEnchantment(id)` checks the enchantments stored in a book.

## Example

```javascript
// Check whether the held item has Fortune.
PlayerEvents.loggedIn(event => {
	// Match an applied enchantment at any level.
	const fortune = ItemFilter.hasEnchantment('minecraft:fortune')
	console.info('Holding Fortune: ' + fortune.test(event.player.mainHandItem))
})
```

## What it does

The applied filter matched a Fortune II pickaxe and rejected the book. The stored filter matched the book and rejected the pickaxe. Neither matched a stick. A separate head slot group check returned false for both a vanilla diamond helmet and a stick.
