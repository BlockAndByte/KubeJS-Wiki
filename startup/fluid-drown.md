---
layout: wiki
title: "Disable drowning"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('fluid', event => {
  event.create('kubejs:fluid_drown').type(type => type.canDrown(false))
})
```

## What it does

The drowning check returns `false`.
