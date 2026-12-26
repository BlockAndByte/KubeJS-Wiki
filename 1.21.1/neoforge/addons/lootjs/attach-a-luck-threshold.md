---
title: "Attach a luck threshold"
topic_id: addon.lootjs.attach-a-luck-threshold
kind: guide
addon_id: lootjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.lootjs.attach-a-luck-threshold.example1
---

Requires [LootJS 1.21.1-3.7.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/lootjs_attach-a-luck-threshold.js`. Restart Minecraft.

## Syntax

`LootEntry.of(value).luck(luck)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:diamond_hoe'` | Item supplied by this loot entry. |
| `luck` | `{ min: 1 }` | Luck used for the loot calculation. |

`entry.luck({ min: 1 })` requests a minimum luck of one.

## Example

```javascript
// Set a minimum luck requirement for a diamond hoe.
ServerEvents.loaded(event => {
	// Add a luck condition with a minimum of one.
	const reward = LootEntry.of('minecraft:diamond_hoe').luck({ min: 1 })
	console.info('Conditions: ' + reward.conditions.size())
})
```

## What it does

The loot entry contained one condition. It was not added to a loot table, so this example does not change drops.
