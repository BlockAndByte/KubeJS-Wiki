---
title: "Set block hardness"
topic_id: core.startup.block-hardness
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hardness.example1
---

Save this in `kubejs/startup_scripts/block-hardness.js`. Restart the server.

```javascript
// Modify a registered block.
BlockEvents.modification(event => {
	// Select stone and set its hardness.
	event.modify('minecraft:stone', block => {
		block.destroySpeed = 4
	})
})
```

## What it does

Stone reported a destroy speed of four. On the server, changing the stone state’s destroy speed to 3 and removing its tool requirement changed both readings. Restoring them returned the speed to 1.5 and reinstated the tool requirement.
