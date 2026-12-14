---
layout: wiki
title: "Change the crafting remainder"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
ItemEvents.modification(event => {
  event.modify('minecraft:honey_bottle', item => {
    item.setCraftingRemainder('minecraft:bowl')
  })
})
```

## What it does

A honey bottle reports a bowl as its crafting remainder.
