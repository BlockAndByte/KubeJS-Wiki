---
layout: wiki
title: "Set a dungeon spawner weight"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Generate the data files configured below.
ServerEvents.generateData('after_mods', event => {
	// Set monster room mobs using the values below.
	event.setMonsterRoomMobs('minecraft:zombie', 7)
})
```

## What it does

Sets the zombie entry in the monster-room mob data map to weight 7.
