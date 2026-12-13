---
layout: wiki
title: "Register a wall"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_type_wall', 'wall')
})
```

## What it does

Registers `kubejs:block_type_wall` with the following state properties — `east`, `north`, `south`, `up`, `waterlogged`, `west`. The matching inventory item uses the same ID.
