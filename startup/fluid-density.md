---
layout: wiki
title: "Set fluid density"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('fluid', event => {
  event.create('kubejs:fluid_density').type(type => type.density(1400))
})
```

## What it does

Sets the registered fluid type’s density to 1400.
