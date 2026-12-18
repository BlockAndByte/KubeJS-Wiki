---
title: Choose point of interest states
topic_id: core.startup.point-of-interest-type-states
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.point-of-interest-type-states.example
section: Startup scripts
related:
  - core.startup.villager-profession-sound
  - core.startup.point-of-interest-type-limits
  - core.startup.villager-profession-id
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the point_of_interest_type registry and use the callback to register entries.
StartupEvents.registry('point_of_interest_type', event => {
	// Register kubejs:point_of_interest_type_states with the settings below.
	event
		.create('kubejs:point_of_interest_type_states')
		.blocks([Block.getBlock('minecraft:emerald_block').defaultBlockState()])
})
```

## What it does

The registered point of interest matches exactly one state, the default state of an emerald block.
