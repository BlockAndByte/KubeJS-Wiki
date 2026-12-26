---
title: "Attach a Fortune ore bonus"
topic_id: addon.lootjs.attach-a-fortune-ore-bonus
kind: guide
addon_id: lootjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.lootjs.attach-a-fortune-ore-bonus.example1
---

Requires [LootJS 1.21.1-3.7.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/lootjs_attach-a-fortune-ore-bonus.js`. Restart Minecraft.

## Syntax

`LootEntry.of(value).applyOreBonus(enchantment)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:diamond'` | Item supplied by this loot entry. |
| `enchantment` | `'minecraft:fortune'` | Enchantment whose level determines the ore bonus. |

`applyOreBonus(enchantment)` attaches the ore bonus calculation to an entry.

## Example

```javascript
// Attach an ore bonus to a diamond entry.
ServerEvents.loaded(event => {
	// Use Fortune as the enchantment for the bonus.
	const reward = LootEntry.of('minecraft:diamond').applyOreBonus('minecraft:fortune')
	console.info('Attached: ' + reward.functions.size())
})
```

## What it does

The diamond entry contained one function. This checks construction without rolling an ore drop.
