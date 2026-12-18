---
title: Configure a point of interest
topic_id: core.startup.point-of-interest-type-limits
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.point-of-interest-type-limits.example
section: Startup scripts
related:
  - core.startup.villager-profession-sound
  - core.startup.point-of-interest-type-states
  - core.startup.villager-profession-id
  - core.startup.villager-profession-tag
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the point_of_interest_type registry and use the callback to register entries.
StartupEvents.registry('point_of_interest_type', event => {
	// Register kubejs:point_of_interest_type_limits with the settings below.
	event
		.create('kubejs:point_of_interest_type_limits')
		.block('minecraft:diamond_block')
		.maxTickets(4)
		.validRange(7)
})
```

## What it does

The diamond block point of interest reports four tickets and a valid range of seven.
