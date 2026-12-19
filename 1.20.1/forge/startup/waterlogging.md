---
title: "Set waterlogging during placement"
topic_id: core.startup.waterlogging
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.waterlogging.example1
---

Save this in `kubejs/startup_scripts/waterlogging.js`. Restart the server.

```javascript
// Choose the block registry and provide a callback.
StartupEvents.registry('block', event => {
	// Register the grate with the waterlogged property and a placement callback.
	event.create('grate').waterlogged().placementState(ctx => {
		ctx.waterlogged()
	})
})
```

## What it does

The placement callback enabled waterlogging when the destination contained water. The same block placed in air had `waterlogged` set to false.
