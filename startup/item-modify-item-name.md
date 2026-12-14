---
layout: wiki
title: "Replace the default item name"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
ItemEvents.modification(event => {
  event.modify('minecraft:flint', item => {
    item.setItemName(Text.of('Flint chip'))
  })
})
```

## What it does

The name of a new flint stack reads `Flint chip`.
