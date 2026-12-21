---
title: Set a chest loot seed
topic_id: core.server.stack-loot-seed
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-loot-seed.example
section: Server scripts
related:
  - core.server.stack-ability
  - core.server.stack-loot-table
  - core.server.round-trip-stack-codec
  - core.server.stack-custom-name
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

The `container_loot` component holds a `loot_table` ID and a numeric `seed`. Both are stored on the chest stack.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stack = Item.of(
		'minecraft:chest[container_loot={ loot_table: "minecraft:chests/simple_dungeon", seed: 123 }]'
	)
	console.info('stack-loot-seed ' + stack.toItemString())
})
```

## What it does

Stores the simple dungeon loot table with seed `123` on the chest item. The script does not generate loot.

## Issues

> On KubeJS 26.1.2-8.0.8, calling `stack.setContainerLootTable('minecraft:chests/simple_dungeon', 123)` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
