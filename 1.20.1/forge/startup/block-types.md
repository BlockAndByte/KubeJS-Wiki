---
title: "Choose a block type"
topic_id: core.startup.block-types
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-types.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/block-types.js`

```javascript
// Pass the registry ID and registration callback.
StartupEvents.registry('block', event => {
	// Pass the entry ID and builder type.
	event.create('trial_slab', 'slab')
	// Pass the entry ID and builder type.
	event.create('trial_stairs', 'stairs')
	// Pass the entry ID and builder type.
	event.create('trial_fence', 'fence')
	// Pass the entry ID and builder type.
	event.create('trial_wall', 'wall')
	// Pass the entry ID and builder type.
	event.create('trial_fence_gate', 'fence_gate')
	// Pass the entry ID and builder type.
	event.create('trial_pressure_plate', 'pressure_plate')
	// Pass the entry ID and builder type.
	event.create('trial_button', 'button').ticksToStayPressed(12).arrowsCanPress(true)
	// Pass the entry ID and builder type.
	event.create('trial_falling', 'falling')
	// Pass the entry ID and builder type.
	event.create('trial_crop', 'crop').age(3).crop('minecraft:carrot').dropSeed(false)
	// Pass the entry ID and builder type.
	event.create('trial_cardinal', 'cardinal')
	// Pass the entry ID and builder type.
	event.create('trial_carpet', 'carpet')
})
```

## What it does

Use the type as the second argument of `event.create` in the block registry. The registered state counts were slab 6, stairs 80, fence 32, wall 324, fence gate 32, pressure plate 2, button 24, falling 1, crop 4, cardinal 4 and carpet 1. The crop used a maximum age of three. An arrow pressed a button configured with `arrowsCanPress(true)` and left the control button off. With `ticksToStayPressed(12)`, the first button released exactly 12 server ticks later. The generated carpet model used red wool, and the wall models used stone. Both checks read the model files in memory. The basic block builder returned the same block after transformation and generated a block model under the registered ID.
