---
layout: wiki
title: "Read an existing default component"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
ItemEvents.modification(event => {
  event.modify('minecraft:leather', item => {
    item.setMaxStackSize(item.get('minecraft:max_stack_size') / 2)
  })
})
```

## What it does

Reads the default maximum stack size and divides it by two. Leather stacks had a limit of 32 after startup.
