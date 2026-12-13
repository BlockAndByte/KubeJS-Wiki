---
layout: wiki
title: "Remove a furnace fuel"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.generateData('after_mods', event => {
    event.removeFurnaceFuel('minecraft:stick')
})
```

## What it does

Removes the stick fuel entry from the NeoForge furnace fuel data map. Coal remains a fuel.
