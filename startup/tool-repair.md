---
layout: wiki
title: "Set a tool repair tag"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('item', event => {
  event.create('kubejs:tool_repair', 'hoe').modifyTier(tier => tier.setRepairItemsTag('minecraft:planks'))
})
```

## What it does

The hoe’s repair component accepts oak planks through the `minecraft:planks` tag.
