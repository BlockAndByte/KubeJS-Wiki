---
layout: wiki
title: "Register a fence"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_type_fence', 'fence')
})
```

## What it does

Registers `kubejs:block_type_fence` with the following state properties — `east`, `north`, `south`, `waterlogged`, `west`. The matching inventory item uses the same ID.
