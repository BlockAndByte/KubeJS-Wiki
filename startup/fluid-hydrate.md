---
layout: wiki
title: "Enable hydration"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('fluid', event => {
  event.create('kubejs:fluid_hydrate').type(type => type.canHydrate(true))
})
```

## What it does

The hydration check accepts the new fluid stack.
