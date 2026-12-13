---
layout: wiki
title: "Limit damage to cactus damage"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('item', event => {
  event.create('kubejs:item_only').onlyHurtBy(['minecraft:cactus'])
})
```

## What it does

The damage check accepts cactus damage and rejects fire damage.
