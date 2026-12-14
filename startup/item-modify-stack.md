---
layout: wiki
title: "Change the stack limit"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
ItemEvents.modification(event => {
  event.modify('minecraft:rabbit_hide', item => {
    item.setMaxStackSize(32)
  })
})
```

## What it does

Rabbit hide stacks now hold up to 32 items.
