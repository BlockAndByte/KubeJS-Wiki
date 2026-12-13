---
layout: wiki
title: "Select a job site by ID"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('villager_profession', event => {
  event.create('kubejs:villager_profession_id').poiType('minecraft:farmer')
})
```

## What it does

The predicate accepts `minecraft:farmer` and rejects the librarian and home sites.
