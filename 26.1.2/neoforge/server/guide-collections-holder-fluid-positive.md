---
title: Check tag membership for water
topic_id: core.server.guide-collections-holder-fluid-positive
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-collections-holder-fluid-positive.example
section: Server scripts
related:
  - core.server.guide-collections-holder-block-positive
  - core.server.guide-collections-holder-item-positive
  - core.server.tag-key-biome
  - core.server.tag-key-block
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the fluid result in obj.
	const obj = Fluid.water(500).fluid
	console.info(
		'Check tag membership for water (holder fluid positive) = ' + obj.hasTag('minecraft:water')
	)
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the fluid result in obj.
	const obj = Fluid.water(500).fluid
	console.info(
		'Check tag membership for water (holder fluid negative) = ' +
			obj.hasTag('minecraft:missing_example')
	)
})
```

## What it does

The first lookup finds the expected tag. The second returns `false` for the missing tag ID.
