---
title: "Change a jump factor"
topic_id: core.startup.jump-factor
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.jump-factor.example1
---

Save this in `kubejs/startup_scripts/jump-factor.js`. Restart the server.

```javascript
// Modify a registered block.
BlockEvents.modification(event => {
	// Select stone and set the jump factor.
	event.modify('minecraft:stone', block => {
		block.jumpFactor = 1.5
	})
})
```

## What it does

Stone reported a jump factor of 1.5.
