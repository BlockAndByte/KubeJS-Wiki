---
title: "Change blast resistance"
topic_id: core.startup.blast-resistance
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.blast-resistance.example1
---

Save this in `kubejs/startup_scripts/blast-resistance.js`. Restart the server.

```javascript
// Change an existing block.
BlockEvents.modification(event => {
	// Choose stone and supply the change callback.
	event.modify('minecraft:stone', block => {
		block.explosionResistance = 12
	})
})
```

## What it does

Stone reports an explosion resistance of 12. Cobblestone remains at 6.
