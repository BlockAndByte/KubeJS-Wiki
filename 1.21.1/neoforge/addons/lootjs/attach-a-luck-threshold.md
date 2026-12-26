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

`luck(bounds)` attaches a condition. `atLeast(1)` gives the range a lower bound of one.

## Example

```javascript
// Attach a luck threshold to a loot entry.
ServerEvents.loaded(event => {
	// Use the vanilla class that represents decimal ranges.
	const Bounds = Java.loadClass('net.minecraft.advancements.critereon.MinMaxBounds$Doubles')
	// Require luck of at least one for a diamond hoe.
	const reward = LootEntry.of('minecraft:diamond_hoe').luck(Bounds.atLeast(1))
	console.info('Attached: ' + reward.conditions.size())
})
```

## What it does

The entry contained one condition. The example does not insert it into a loot table.
