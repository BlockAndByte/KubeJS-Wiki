---
title: "Remove block collision"
topic_id: core.startup.remove-collision
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.remove-collision.example1
---

Save this in `kubejs/startup_scripts/remove-collision.js`. Restart the server.

```javascript
// Modify a registered block.
BlockEvents.modification(event => {
	// Select stone and disable collision.
	event.modify('minecraft:stone', block => {
		block.hasCollision = false
	})
})
```

## What it does

The collision shape for stone was empty after startup.
