---
layout: wiki
title: "Give an item durability"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('item', event => {
  event.create('kubejs:item_durability').maxDamage(60)
})
```

## What it does

Sets maximum damage to 60.
