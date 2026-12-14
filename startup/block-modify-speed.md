---
layout: wiki
title: "Change a block speed factor"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
BlockEvents.modification(event => {
  event.modify('minecraft:orange_glazed_terracotta', block => {
    block.setSpeedFactor(0.75)
  })
})
```

## What it does

The movement speed factor of orange glazed terracotta becomes 0.75.
