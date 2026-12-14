---
layout: wiki
title: "Add a custom item name"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
ItemEvents.modification(event => {
  event.modify('minecraft:prismarine_crystals', item => {
    item.setCustomName(Text.of('Sea glass'))
  })
})
```

## What it does

The custom name on a new stack of prismarine crystals is `Sea glass`.
