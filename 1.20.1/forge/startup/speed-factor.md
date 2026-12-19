---
title: "Change a movement factor"
topic_id: core.startup.speed-factor
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.speed-factor.example1
---

Save this in `kubejs/startup_scripts/speed-factor.js`. Restart the server.

```javascript
// Modify a registered block.
BlockEvents.modification(event => {
	// Select stone and set the speed factor.
	event.modify('minecraft:stone', block => {
		block.speedFactor = 0.75
	})
})
```

## What it does

Stone reported a speed factor of 0.75. This check read the property directly.
