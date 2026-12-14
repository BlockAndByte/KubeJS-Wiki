---
layout: wiki
title: "Change a block light level"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
BlockEvents.modification(event => {
  event.modify('minecraft:gray_glazed_terracotta', block => {
    block.setLightEmission(11)
  })
})
```

## What it does

The default gray glazed terracotta state emits light level 11.
