---
layout: wiki
title: "Configure a block item"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_item').item(item => item.maxStackSize(16))
})
```

## What it does

Sets the corresponding block item’s stack limit to 16.
