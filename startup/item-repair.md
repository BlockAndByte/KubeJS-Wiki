---
layout: wiki
title: "Disable combining items for repair"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('item', event => {
  event.create('kubejs:item_repair').maxDamage(80).disableRepair()
})
```

## What it does

The registered stack returns `false` from `isCombineRepairable()`. This checks combination repair only.
