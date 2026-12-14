---
layout: wiki
title: "Set default block properties"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
ItemEvents.modification(event => {
  event.modify('minecraft:spruce_stairs', item => {
    item.setBlockStateProperties({ facing: 'west' })
  })
})
```

## What it does

The spruce stairs item stores `west` for the facing property.
