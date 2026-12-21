---
title: Set a chest loot table
topic_id: core.server.stack-loot-table
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-loot-table.example
section: Server scripts
related:
  - core.server.stack-loot-seed
  - core.server.stack-custom-name
  - core.server.stack-ability
  - core.server.stack-base-color
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Set `loot_table` inside `container_loot` on the chest item. The example omits the seed.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stack = Item.of(
		'minecraft:chest[container_loot={ loot_table: "minecraft:chests/simple_dungeon" }]'
	)
	console.info('stack-loot-table ' + stack.toItemString())
})
```

## What it does

Stores the simple dungeon loot table on a chest item. The script does not generate loot.

## Issues

> On KubeJS 26.1.2-8.0.8, calling `stack.setContainerLootTable('minecraft:chests/simple_dungeon')` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
