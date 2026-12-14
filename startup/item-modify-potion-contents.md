---
layout: wiki
title: "Set default potion contents"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
ItemEvents.modification(event => {
  event.modify('minecraft:splash_potion', item => {
    item.setPotionContents({ potion: 'minecraft:healing' })
  })
})
```

## What it does

The default splash potion holds Healing.
