---
layout: wiki
title: "Make an item unstackable"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('item', event => {
  event.create('kubejs:item_single').unstackable()
})
```

## What it does

Limits the new item to one per stack.
