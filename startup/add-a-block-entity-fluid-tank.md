---
layout: wiki
title: "Add a block entity fluid tank"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:add_a_block_entity_fluid_tank with the settings below.
	event.create('kubejs:add_a_block_entity_fluid_tank').blockEntity(info => {
		info.fluidTank('tank', ['north'], 1000, 'minecraft:water')
		info.rightClickFillsTank('tank')
	})
})
```

## What it does

Exposes a north-facing tank that accepts up to 1,000 mB of water and rejects lava. Right-click the block with a water bucket to fill the tank and receive an empty bucket.
