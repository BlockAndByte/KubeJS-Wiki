---
layout: wiki
title: "Set a stack limit"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('item', event => {
  event.create('kubejs:item_stack').maxStackSize(24)
})
```

## What it does

Sets the new item’s stack limit to 24.
