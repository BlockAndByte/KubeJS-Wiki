---
layout: wiki
title: "Enable attribute synchronization"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('attribute', event => {
  event.create('kubejs:attribute_sync').range(2, 0, 10).syncable(true)
})
```

## What it does

Sets the attribute’s client synchronization flag to `true`.
