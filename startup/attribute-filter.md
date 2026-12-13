---
layout: wiki
title: "Select entity types for an attribute"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('attribute', event => {
  event.create('kubejs:attribute_filter').range(1, 0, 4).attachTo(type => type === Java.loadClass('net.minecraft.world.entity.EntityType').CHICKEN)
})
```

## What it does

The predicate selects chickens. A chicken had the attribute, while a cow and a zombie did not.
