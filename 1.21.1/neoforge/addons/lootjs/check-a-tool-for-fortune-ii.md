---
title: "Check a tool for Fortune II"
topic_id: addon.lootjs.check-a-tool-for-fortune-ii
kind: guide
addon_id: lootjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.lootjs.check-a-tool-for-fortune-ii.example1
---

Requires [LootJS 1.21.1-3.7.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/lootjs_check-a-tool-for-fortune-ii.js`. Restart Minecraft.

## Syntax

`ItemFilter.hasEnchantment(id, level)` builds an item filter. `test(stack)` checks the supplied item.

## Example

```javascript
// Check a tool for Fortune II when a player logs in.
PlayerEvents.loggedIn(event => {
	// Supply the enchantment ID and required level.
	const fortune = ItemFilter.hasEnchantment('minecraft:fortune', 2)
	console.info('Fortune II equipped: ' + fortune.test(event.player.mainHandItem))
})
```

## What it does

An empty hand returned false. A diamond pickaxe with Fortune II returned true.

## Issues

> `Predicates.lookup()` returned null inside the loot modifier event. Both `Predicates.enchantment(id)` and `Predicates.enchantment(id, level)` failed during lookup. The item filter above worked with the same enchantment.
