---
layout: wiki
title: "Change block properties"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

```javascript
BlockEvents.modification(event => {
    event.modify('minecraft:dirt', block => {
        block.destroySpeed = 2
        block.explosionResistance = 3
    })
})
```

## What it does

Sets dirt destruction speed to 2 and explosion resistance to 3.
