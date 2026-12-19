---
title: "Create a pickaxe tier"
topic_id: core.startup.tool-tier
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.tool-tier.example1
---

Save this in `kubejs/startup_scripts/tool-tier.js`. Restart the server.

```javascript
// Define a tool material.
ItemEvents.toolTierRegistry(event => {
	// Name the tier and set its properties in the callback.
	event.add('trial', tier => {
		tier.uses = 321
		tier.speed = 7
		tier.level = 2
	})
})
// Select the item registry and provide the item builder.
StartupEvents.registry('item', event => {
	// Give the item ID and tool type, then assign the tier.
	event.create('trial_pick', 'pickaxe').tier('trial')
})
```

## What it does

The pickaxe reports 321 durability, speed 7 and mining level 2.
