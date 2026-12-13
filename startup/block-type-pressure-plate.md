---
layout: wiki
title: "Register a pressure plate"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_type_pressure_plate', 'pressure_plate')
})
```

## What it does

Registers `kubejs:block_type_pressure_plate` with the following state properties — `powered`. The matching inventory item uses the same ID.
