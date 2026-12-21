---
title: Preserve a custom name when replacing loot
topic_id: addon.lootjs.lootjs-preserve
kind: guide
addon_id: lootjs
folders:
  - server_scripts
examples:
  - addon.lootjs.lootjs-preserve.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Keep the stack count and copy the custom name from emeralds to diamonds in a bonus chest.

## Syntax

`loot.replace(filter, replacement, keepCount, components)` keeps the original quantity when the flag is true. Include `CUSTOM_NAME` in the component list to preserve the name.

## Example

```javascript
LootJS.modifiers(event => {
	// Change loot in the starting bonus chest.
	event.addTableModifier('minecraft:chests/spawn_bonus_chest').customAction((ctx, loot) => {
		// Choose the component to copy onto the replacement.
		const Components = Java.loadClass('net.minecraft.core.component.DataComponents')

		// Add four named emeralds, then replace them with diamonds.
		// Item, count.
		loot.addEntry(LootEntry.of('minecraft:emerald', 4).setName(Text.of('Treasure')))
		// Loot filter, replacement, preserve count, component types.
		loot.replace('minecraft:emerald', LootEntry.of('minecraft:diamond'), true, [Components.CUSTOM_NAME])
	})
})
```

## What it does

The bonus chest roll produced four diamonds named Treasure. The third argument keeps the count. The fourth lists the components to copy.
