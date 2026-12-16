---
layout: wiki
title: "Handle an item interaction with an entity"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle ItemEvents.entityInteracted with the callback below.
ItemEvents.entityInteracted('minecraft:stick', event => {
	// Player using the values below.
	event.player.addTag('kubejs_stick_interaction')
})
```

## What it does

Tags the player when they interact with an entity using a stick.
