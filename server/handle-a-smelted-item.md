---
layout: wiki
title: "Handle a smelted item"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle ItemEvents.smelted with the callback below.
ItemEvents.smelted('minecraft:baked_potato', event => {
	// Player using the values below.
	event.player.addTag('kubejs_baked_potato_smelted')
})
```

## What it does

Tags the player when they take a baked potato from the furnace output slot. A glass output leaves the tag unchanged.
