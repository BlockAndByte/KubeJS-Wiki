---
layout: wiki
title: "Change the correct tool requirement"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
BlockEvents.modification(event => {
  event.modify('minecraft:brown_glazed_terracotta', block => {
    block.setRequiresTool(false)
  })
})
```

## What it does

The correct-tool requirement on brown glazed terracotta is `false` after startup.
