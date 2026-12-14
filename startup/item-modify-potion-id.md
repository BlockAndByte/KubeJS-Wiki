---
layout: wiki
title: "Set the default potion ID"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
ItemEvents.modification(event => {
  event.modify('minecraft:lingering_potion', item => {
    item.setPotionId('minecraft:swiftness')
  })
})
```

## What it does

The default lingering potion holds Swiftness.
