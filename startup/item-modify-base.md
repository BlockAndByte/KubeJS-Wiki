---
layout: wiki
title: "Set a default base color"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
ItemEvents.modification(event => {
  event.modify('minecraft:shield', item => {
    item.setBaseColor('red')
  })
})
```

## What it does

The shield’s base color is red.
