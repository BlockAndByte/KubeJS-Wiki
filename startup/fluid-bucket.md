---
layout: wiki
title: "Skip bucket registration"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('fluid', event => {
  event.create('kubejs:fluid_bucket').noBucket()
})
```

## What it does

The registered fluid returns `minecraft:air` as its bucket item.
