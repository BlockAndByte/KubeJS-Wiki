---
title: "Change an explosion radius"
topic_id: core.server.explosion-size
kind: guide
folders:
  - server_scripts
examples:
  - core.server.explosion-size.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/explosion-size.js`

**Disposable world only.** This replaces two blocks at (0, 80, 0) and (1, 80, 0) and triggers a block-breaking explosion on server load. The size override stays active for later explosions. Use one example at a time and remove it after the check.

## Syntax

`event.size = 4`

Set the size in the before callback. The original strength passed to the level is one.

## Example

```javascript
// Change an explosion radius.
let pig, near, mode
// Change the radius before the blast.
LevelEvents.beforeExplosion(event => {
	if (!mode) return
	event.size = 4
	console.info('size ' + mode + '/' + event.size)
})

// Protect the pig and white wool in the single-target check.
LevelEvents.afterExplosion(event => {
	if (!mode) return
	if (mode === 'one') {
		// Preserve this pig.
		event.removeAffectedEntity(pig)
		// Preserve the white wool.
		event.removeAffectedBlock(near)
	} else {
		// Exclude all entities in the alternate mode.
		event.removeAllAffectedEntities()
		// Exclude all blocks in the alternate mode.
		event.removeAllAffectedBlocks()
	}
})

// Prepare one isolated explosion when the server loads.
ServerEvents.loaded(event => {
	// Use the Overworld.
	const l = event.server.overworld()
	// Load the block interaction mode.
	const interaction = Java.loadClass('net.minecraft.world.level.Level$ExplosionInteraction')
	function blast(x, kind) {
		mode = kind
		// Select the X coordinate, height and Z coordinate of the protected wool.
		near = l.getBlock(x, 80, 0)
		// Select the adjacent block at the same height and Z coordinate.
		const second = l.getBlock(x + 1, 80, 0)
		near.set('minecraft:white_wool')
		second.set('minecraft:red_wool')
		pig = l.createEntity('minecraft:pig')
		// Center the pig above the white wool using X, Y and Z.
		pig.setPosition(x + 0.5, 81.1, 0.5)
		pig.spawn()
		// Use no source, the three center coordinates, strength one and block interaction.
		l.explode(null, x + 0.5, 80.5, 0.5, 1, interaction.BLOCK)
		pig.discard()
	}
	// Start at X zero and protect one block and one pig.
	blast(0, 'one')
})
```

## What it does

Assigning `event.size = 4` changed the reported radius from the requested 1 to 4 before the explosion.
