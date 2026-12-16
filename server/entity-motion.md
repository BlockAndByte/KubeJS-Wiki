---
layout: wiki
title: "Change entity motion"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an oak log with your main hand. The example uses an unspawned entity. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:oak_log', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.getBlock()
	// Create the entity used by this example.
	const mob = block.createEntity('minecraft:chicken')
	mob.setMotionX(0.25)
	mob.setMotionY(0.5)
	mob.setMotionZ(-0.25)
	console.info(
		'entity-motion ' + [mob.getMotionX(), mob.getMotionY(), mob.getMotionZ()].join(' / ')
	)
})
```

## What it does

Sets three velocity components on a new chicken object and reads them back. This checks the stored values without spawning the chicken.
