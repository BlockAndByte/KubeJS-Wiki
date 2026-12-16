---
layout: wiki
title: "Measure distances from an entity"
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
	mob.setPosition(block.x + 3, block.y, block.z + 4)
	// Store the pos result in pos.
	const pos = block.getPos()
	console.info(
		'entity-distance ' +
			[
				mob.distanceToBlock(pos),
				mob.distanceToBlockSqr(pos),
				mob.distanceTo(block.x, block.y, block.z),
				mob.distanceTo(KMath.v3(block.x, block.y, block.z)),
				mob.getDistanceSq(pos),
				mob.getDistance(block.x, block.y, block.z),
				mob.getDistanceSq(block.x, block.y, block.z)
			].join(' / ')
	)
})
```

## What it does

The entity is offset three blocks on X and four on Z. Measuring to the integer coordinates gives 5 and a squared distance of 25. The block-position forms measured to the block center and gave a squared distance of 18.75.
