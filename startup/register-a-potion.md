---
layout: wiki
title: "Register a potion"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

```javascript
StartupEvents.registry('potion', event => {
    event.create('kubejs:audit_potion').effect('minecraft:speed', 120, 1)
})
```

## What it does

Registers a potion with one Speed II effect lasting 120 ticks.
