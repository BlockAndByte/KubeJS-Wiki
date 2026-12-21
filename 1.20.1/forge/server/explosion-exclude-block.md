---
title: "Protect one block from an explosion"
topic_id: core.server.explosion-exclude-block
kind: guide
folders:
  - server_scripts
examples:
  - core.server.explosion-exclude-block.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/explosion-exclude-block.js`

**Disposable world only.** This replaces two blocks at (0, 80, 0) and (1, 80, 0) and triggers a block-breaking explosion on server load. The size override stays active for later explosions. Use one example at a time and remove it after the check.

## Syntax

`event.removeAffectedBlock(near)`

Exclude the white wool from the affected blocks. The adjacent red wool remains exposed.

## Example

```javascript
// Protect one block from an explosion.
let pig, near, mode
// Filter the affected lists.
LevelEvents.afterExplosion(event => {
	if (!mode) return
	// Look for the red wool.
	const control = event.affectedBlocks.some(b => b.id === 'minecraft:red_wool')
	// Check the pig and the white wool too.
	const found =
		control &&
		event.affectedEntities.contains(pig) &&
		event.affectedBlocks.some(b => b.pos.equals(near.pos))
	if (mode === 'one') {
		// Exclude the pig.
		event.removeAffectedEntity(pig)
		// Exclude the white wool.
		event.removeAffectedBlock(near)
	} else {
		// Exclude all entities in the alternate mode.
		event.removeAllAffectedEntities()
		// Exclude all blocks in the alternate mode.
		event.removeAllAffectedBlocks()
	}
	console.info(
		'filter ' +
			[
				mode,
				found,
				!event.affectedEntities.contains(pig),
				!event.affectedBlocks.some(b => b.pos.equals(near.pos)),
				event.affectedBlocks.size() === 0
			].join('/')
	)
})

// Set the radius for the wool comparison.
LevelEvents.beforeExplosion(event => {
	if (!mode) return
	event.size = 4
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

Find the target in `event.affectedBlocks` and pass its block object to `event.removeAffectedBlock(block)`. The white wool survived while adjacent red wool broke. Read the position again from the level to check the result.
