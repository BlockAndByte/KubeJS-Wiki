---
layout: wiki
title: "Remove fire resistance"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('item', event => {
  event.create('kubejs:item_fire_option').fireResistant(true).fireResistant(false)
})
```

## What it does

Enables fire resistance and then clears it. The final item has no damage resistance component.
