---
layout: wiki
title: "Set a default loot table seed"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
ItemEvents.modification(event => {
  event.modify('minecraft:pink_shulker_box', item => {
    item.setContainerLootTable('minecraft:chests/simple_dungeon', 42)
  })
})
```

## What it does

The pink shulker box item stores loot table seed 42.
