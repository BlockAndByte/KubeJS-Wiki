---
layout: wiki
title: "Handle a destroyed item"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ItemEvents.destroyed('minecraft:wooden_pickaxe', event => {
    event.player.addTag('kubejs_wooden_pickaxe_destroyed')
})
```

## What it does

Tags the player when the destroyed item is a wooden pickaxe.
