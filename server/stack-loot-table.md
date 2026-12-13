---
layout: wiki
title: "Set a chest loot table"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const stack = Item.of('minecraft:chest[container_loot={ loot_table: "minecraft:chests/simple_dungeon" }]')
  console.info('stack-loot-table ' + (stack.toItemString()))
})
```

## What it does

Stores the simple dungeon loot table on a chest item. The script does not generate loot.

## Issues

> On the tested build, calling `stack.setContainerLootTable('minecraft:chests/simple_dungeon')` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
