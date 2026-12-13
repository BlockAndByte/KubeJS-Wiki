---
layout: wiki
title: "Enable extinguishing"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('fluid', event => {
  event.create('kubejs:fluid_extinguish').type(type => type.canExtinguish(true))
})
```

## What it does

The extinguishing check returns `true`.
