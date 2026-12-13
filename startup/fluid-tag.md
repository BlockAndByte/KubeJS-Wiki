---
layout: wiki
title: "Add a fluid tag"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('fluid', event => {
  event.create('kubejs:fluid_tag').tag('kubejs:sample_fluids')
})
```

## What it does

The source fluid’s tags include `kubejs:sample_fluids`.
