---
layout: wiki
title: "Register a door"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_type_door', 'door')
})
```

## What it does

Registers `kubejs:block_type_door` with the following state properties — `facing`, `half`, `hinge`, `open`, `powered`. The matching inventory item uses the same ID.
