---
layout: wiki
title: "Set a default container loot table"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
ItemEvents.modification(event => {
  event.modify('minecraft:cyan_shulker_box', item => {
    item.setContainerLootTable('minecraft:chests/simple_dungeon')
  })
})
```

## What it does

The cyan shulker box item carries a reference to the simple dungeon loot table. The test read the table ID without generating loot.
