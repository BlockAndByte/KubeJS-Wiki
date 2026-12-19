---
title: "Change block friction"
topic_id: core.startup.block-friction
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-friction.example1
---

Save this in `kubejs/startup_scripts/block-friction.js`. Restart the server.

```javascript
// Modify a registered block.
BlockEvents.modification(event => {
	// Select stone and adjust its movement property.
	event.modify('minecraft:stone', block => {
		block.friction = 0.25
	})
})
```

## What it does

After startup, stone reported friction of 0.25.
