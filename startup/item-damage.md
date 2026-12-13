---
layout: wiki
title: "Reject cactus damage"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('item', event => {
  event.create('kubejs:item_damage').canBeHurtBy((stack, source) => false)
})
```

## What it does

The callback rejects both cactus and fire damage in the item’s damage check.
