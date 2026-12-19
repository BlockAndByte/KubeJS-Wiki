---
title: "Change emitted light"
topic_id: core.startup.light-emission
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.light-emission.example1
---

Save this in `kubejs/startup_scripts/light-emission.js`. Restart the server.

```javascript
// Modify a registered block.
BlockEvents.modification(event => {
	// Select stone and set its emitted light.
	event.modify('minecraft:stone', block => {
		block.lightEmission = 9
	})
})
```

## What it does

The stone block state reported a light emission of nine.
