---
layout: wiki
title: "Register stairs"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_type_stairs', 'stairs')
})
```

## What it does

Registers `kubejs:block_type_stairs` with the following state properties — `facing`, `half`, `shape`, `waterlogged`. The matching inventory item uses the same ID.
