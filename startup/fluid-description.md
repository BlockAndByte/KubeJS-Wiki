---
layout: wiki
title: "Choose a fluid translation key"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('fluid', event => {
  event.create('kubejs:fluid_description').type(type => type.descriptionId('block.minecraft.water'))
})
```

## What it does

The fluid type returns `block.minecraft.water` as its translation key.
