---
layout: wiki
title: "Change a block jump factor"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
BlockEvents.modification(event => {
  event.modify('minecraft:pink_glazed_terracotta', block => {
    block.setJumpFactor(1.5)
  })
})
```

## What it does

Pink glazed terracotta reports a jump factor of 1.5.
