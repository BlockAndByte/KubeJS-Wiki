---
layout: wiki
title: "Handle a smelted item"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ItemEvents.smelted('minecraft:baked_potato', event => {
    event.player.addTag('kubejs_baked_potato_smelted')
})
```

## What it does

Tags the player when they take a baked potato from the furnace output slot. A glass output leaves the tag unchanged.
