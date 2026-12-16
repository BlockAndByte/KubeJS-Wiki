---
layout: wiki
title: "Handle a crafted item"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Use `ItemEvents.crafted` with the crafted item ID to respond to that output.

```javascript
// Handle ItemEvents.crafted with the callback below.
ItemEvents.crafted('minecraft:torch', event => {
	// Player using the values below.
	event.player.addTag('kubejs_crafted_verified')
})
```

## What it does

Adds a command tag to the player when the crafted output is a torch.
