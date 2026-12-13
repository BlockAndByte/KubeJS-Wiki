---
layout: wiki
title: "Set the incorrect drops tag"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('item', event => {
  event.create('kubejs:tool_drops', 'pickaxe').modifyTier(tier => tier.setIncorrectBlocksForDropsTag('minecraft:incorrect_for_wooden_tool'))
})
```

## What it does

The pickaxe’s tool rules reference `minecraft:incorrect_for_wooden_tool`.
