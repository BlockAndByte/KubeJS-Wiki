---
title: "Select workstation block states"
topic_id: core.startup.poi-states
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.poi-states.example1
---

Save this in `kubejs/startup_scripts/poi-states.js`. Restart the server.

```javascript
// Pass the point of interest registry and a callback.
StartupEvents.registry('point_of_interest_type',event=>{
	// Load the vanilla block constants.
	const Blocks=Java.loadClass('net.minecraft.world.level.block.Blocks')
	// Register a studio with the default states of red and blue wool.
	event.create('studio').blocks([Blocks.RED_WOOL.defaultBlockState(),Blocks.BLUE_WOOL.defaultBlockState()])
})
```

## What it does

The point of interest contained two matching states, one for each wool color.
