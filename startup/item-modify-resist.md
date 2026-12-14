---
layout: wiki
title: "Set damage resistance"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
ItemEvents.modification(event => {
  event.modify('minecraft:raw_iron', item => {
    item.setDamageResistance('#minecraft:is_fire')
  })
})
```

## What it does

Raw iron has a damage resistance component referencing `minecraft:is_fire`.
