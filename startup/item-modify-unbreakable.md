---
layout: wiki
title: "Make a tool unbreakable"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
ItemEvents.modification(event => {
  event.modify('minecraft:stone_hoe', item => {
    item.setUnbreakable()
  })
})
```

## What it does

The stone hoe has an unbreakable component.
