---
title: Count step callbacks on a multipart entity
topic_id: addon.entityjs.entityjs-part-steps
kind: guide
addon_id: entityjs
folders:
  - server_scripts
examples:
  - addon.entityjs.entityjs-part-steps.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Stand on a level sandstone floor with five clear blocks to the east. Reload the scripts and check the server log.

## Syntax

Use `nextStep` to supply a step distance and `playStepSound` to count calls. The local helper compares distances of 1 and 20 over three identical moves.

## Example

```javascript
// Count step callbacks while a detached part moves over a flat floor.
function countPartSteps(player, distance) {
	// Load the EntityJS builder for one part.
	const Builder = Java.loadClass('net.liopyu.entityjs.builders.nonliving.entityjs.PartBuilder')
	// Load the part class.
	const Part = Java.loadClass('net.liopyu.entityjs.entities.nonliving.entityjs.PartEntityJS')
	// Move the part under its own power.
	const Mover = Java.loadClass('net.minecraft.world.entity.MoverType')
	// Describe a two-block stride with a slight downward motion.
	const Vec = Java.loadClass('net.minecraft.world.phys.Vec3')
	// Create a temporary parent without spawning it.
	const cow = player.level.createEntity('minecraft:cow')
	let steps = 0
	// Choose the next step threshold and count sound callbacks.
	const builder = new Builder()
		.nextStep(part => distance)
		.playStepSound(context => steps++)
	// Attach one part to the cow.
	// Parent, part name, width, height, builder.
	const part = new Part(cow, 'foot', 1, 1, builder)
	try {
		for (let i = 0; i < 3; i++) {
			// Repeat the same stride over the same blocks.
			// X, y, z.
			part.setPos(player.x + 2, player.y, player.z)
			part.setOnGround(true)
			// part.move: type, displacement. Vec: x, y, z.
			part.move(Mover.SELF, new Vec(2, -0.1, 0))
		}
		return steps
	} finally {
		part.discard()
		cow.discard()
	}
}

let measuredSteps = false
// Compare both thresholds once a player is standing on the ground.
PlayerEvents.tick(event => {
	if (measuredSteps || !event.player.onGround()) return
	measuredSteps = true
	// Player, step count.
	console.info('Part steps ' + countPartSteps(event.player, 1) + '/' + countPartSteps(event.player, 20))
})
```

## What it does

The part repeats the same two-block stride three times. With `nextStep` returning `1`, `playStepSound` runs three times. With `20`, it runs once. The log prints `Part steps 3/1`. The example counts callbacks without spawning a cow or playing a replacement sound.
