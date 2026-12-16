---
layout: wiki
title: "Set entity rotation"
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
	mob.setPosition(block)
	mob.setRotation(90, 15)
	// Store the facing result in facing.
	const facing = mob.getFacing()
	mob.setPositionAndRotation(block.x, block.y, block.z, 180, 30)
	console.info('entity-rotate ' + [facing, mob.getFacing()].join(' / '))
})
```

## What it does

Sets a chicken’s position from the log and rotates it to face west. Setting position and rotation together then changed the facing to north.

On a server player, `setPositionAndRotation(x, y, z, yaw, pitch)` preserved fractional coordinates and negative angles. Read the angles through `player.yaw` and `player.pitch`.
