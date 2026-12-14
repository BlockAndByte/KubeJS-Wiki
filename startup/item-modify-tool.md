---
layout: wiki
title: "Set default tool properties"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
ItemEvents.modification(event => {
  event.modify('minecraft:wooden_shovel', item => {
    item.setTool({ rules: [], defaultMiningSpeed: 2.5, damagePerBlock: 1, canDestroyBlocksInCreative: true })
  })
})
```

## What it does

The wooden shovel has a default mining speed of 2.5 with an empty list of special rules.
