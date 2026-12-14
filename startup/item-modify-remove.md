---
layout: wiki
title: "Remove a default component"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
ItemEvents.modification(event => {
  event.modify('minecraft:golden_shovel', item => {
    item.removeComponent('minecraft:repairable')
  })
})
```

## What it does

A new golden shovel has no repairable component.
