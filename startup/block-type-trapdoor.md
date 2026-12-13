---
layout: wiki
title: "Register a trapdoor"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_type_trapdoor', 'trapdoor')
})
```

## What it does

Registers `kubejs:block_type_trapdoor` with the following state properties — `facing`, `half`, `open`, `powered`, `waterlogged`. The matching inventory item uses the same ID.
