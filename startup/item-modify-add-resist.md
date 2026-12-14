---
layout: wiki
title: "Add damage resistance"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
ItemEvents.modification(event => {
  event.modify('minecraft:raw_gold', item => {
    item.addDamageResistance('#minecraft:is_fire')
  })
})
```

## What it does

The resulting damage resistance on raw gold includes the `minecraft:is_fire` tag.
