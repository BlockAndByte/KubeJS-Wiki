---
title: "Find a loot pool by name"
topic_id: addon.lootjs.find-a-loot-pool-by-name
kind: guide
addon_id: lootjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.lootjs.find-a-loot-pool-by-name.example1
---

Requires [LootJS 1.21.1-3.7.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/lootjs_find-a-loot-pool-by-name.js`. Restart Minecraft.

## Syntax

`name(label)` gives the pool a label. `getPoolByName(label)` finds it again on the same table.

## Example

```javascript
// Inspect a named loot pool in a temporary table.
ServerEvents.loaded(event => {
	// Load the LootJS table class.
	const Table = Java.loadClass('com.almostreliable.lootjs.loot.table.MutableLootTable')
	// Get the vanilla parameter sets for loot contexts.
	const Types = Java.loadClass('net.minecraft.world.level.storage.loot.parameters.LootContextParamSets')
	// Supply a chest context and an ID for the temporary table.
	const table = new Table(Types.CHEST, 'kubejs:example')
	table.createPool().name('tools')
	// Find the pool by its name.
	const pool = table.getPoolByName('tools')
	console.info('Loot pool: ' + pool.getName())
})
```

## What it does

The lookup returned the tools pool. The temporary table is independent of registered loot tables.
