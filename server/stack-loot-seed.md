---
layout: wiki
title: "Set a chest loot seed"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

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

> On the tested build, calling `stack.setContainerLootTable('minecraft:chests/simple_dungeon', 123)` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
