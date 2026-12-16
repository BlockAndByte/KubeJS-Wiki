---
layout: wiki
title: "Add a block entity inventory"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:add_a_block_entity_inventory with the settings below.
	event.create('kubejs:add_a_block_entity_inventory').blockEntity(info => {
		info.inventory('storage', ['up'], 2, 1, 'minecraft:stick')
	})
})
```

## What it does

Adds a two-slot inventory exposed on the top face. It accepts sticks and rejects feathers.
