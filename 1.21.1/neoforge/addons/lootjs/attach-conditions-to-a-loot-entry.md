---
title: "Attach conditions to a loot entry"
topic_id: addon.lootjs.attach-conditions-to-a-loot-entry
kind: guide
addon_id: lootjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.lootjs.attach-conditions-to-a-loot-entry.example1
---

Requires [LootJS 1.21.1-3.7.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/lootjs_attach-conditions-to-a-loot-entry.js`. Restart Minecraft.

## Syntax

`entry.killedByPlayer()`

`entry.isLightLevel(min, max)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `min` | `1` | Lower bound of the range. |
| `max` | `7` | Upper bound of the range. |

`killedByPlayer()` adds a player kill requirement. `isLightLevel(min, max)` adds a light range.

## Example

```javascript
// Inspect conditions before using the entry in a loot table.
ServerEvents.loaded(event => {
	// Create an entry for a diamond hoe.
	const entry = LootEntry.of('minecraft:diamond_hoe')
	// Require a player kill.
	entry.killedByPlayer()
	// Set the minimum and maximum light levels.
	entry.isLightLevel(1, 7)
	console.info('Conditions: ' + entry.conditions.size())
})
```

## What it does

The entry held two conditions. This checks how conditions are attached. No table is edited and no item drops.
