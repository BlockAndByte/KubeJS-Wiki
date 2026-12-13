---
layout: wiki
title: "Register a fence gate"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_type_fence_gate', 'fence_gate')
})
```

## What it does

Registers `kubejs:block_type_fence_gate` with the following state properties — `facing`, `in_wall`, `open`, `powered`. The matching inventory item uses the same ID.
