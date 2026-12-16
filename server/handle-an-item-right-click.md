---
layout: wiki
title: "Handle an item right click"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle the matching right-click interaction.
ItemEvents.rightClicked('minecraft:stick', event => {
	// Player using the values below.
	event.player.addTag('kubejs_stick_used')
})
```

## What it does

Tags a player when the held item is a stick. The feather control leaves the player untagged.
