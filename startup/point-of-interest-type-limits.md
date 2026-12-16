---
layout: wiki
title: "Configure a point of interest"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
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
