---
layout: wiki
title: "Set a dungeon spawner weight"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.generateData('after_mods', event => {
    event.setMonsterRoomMobs('minecraft:zombie', 7)
})
```

## What it does

Sets the zombie entry in the monster-room mob data map to weight 7.
