---
title: "Read the enchantments chosen at a table"
topic_id: addon.morejs.read-the-enchantments-chosen-at-a-table
kind: guide
addon_id: morejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.morejs.read-the-enchantments-chosen-at-a-table.example1
---

Requires [MoreJS 1.21.1-0.16.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/morejs_read-the-enchantments-chosen-at-a-table.js`. Restart Minecraft.

## Syntax

`event.enchantmentIds` lists the selected enchantment IDs. `event.enchantments` includes their levels. `event.requiredLevel` reports the level requirement.

## Example

```javascript
// Check whether enchanting a tool produced any enchantments.
MoreJS.playerEnchant(event => {
	console.info('Has enchantments: ' + (event.enchantmentIds.size() > 0))
})
```

## What it does

Choosing the first offer enchanted a diamond pickaxe. The ID list had one entry per enchantment. The server reported three table slots for offers.
