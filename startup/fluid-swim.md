---
layout: wiki
title: "Disable swimming"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('fluid', event => {
  event.create('kubejs:fluid_swim').type(type => type.canSwim(false))
})
```

## What it does

The swimming check returns `false`.
