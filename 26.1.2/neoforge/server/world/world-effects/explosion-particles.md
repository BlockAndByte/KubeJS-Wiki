---
title: Choose an explosion particle and sound
topic_id: core.server.explosion-particles
kind: guide
folders:
  - server_scripts
examples:
  - core.server.explosion-particles.example
section: Server scripts
related:
  - core.server.level-flash
  - core.server.level-particles
  - core.server.level-force-particles
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use an empty test world only. Right-click tuff to trigger two explosions twelve blocks above it. These blasts can damage blocks and entities. Keep the area clear.

## Syntax

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:tuff'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

## Example

```javascript
// Run the example when a player right-clicks tuff.
// Match minecraft:tuff, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:tuff', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Load vanilla particle types.
	const types = Java.loadClass('net.minecraft.core.particles.ParticleTypes')
	// Load vanilla sound events.
	const sounds = Java.loadClass('net.minecraft.sounds.SoundEvents')
	// Set the two particle choices and the sound.
	// X, y, z, explosion options.
	const burst = (strength,particles) => event.level.explode(event.block.x+0.5,event.block.y+12,event.block.z+0.5,{
		strength:strength,mode:'block',causesFire:false,particles:particles,
		smallParticles:types.HEART,largeParticles:types.HAPPY_VILLAGER,explosionSound:sounds.NOTE_BLOCK_BELL
	})
	// Strength, particle flag.
	burst(0.5,false)
	console.info('RESULT blastwire.small ' + event.block.id)
	// Strength, particle flag.
	burst(2.5,true)
	console.info('RESULT blastwire.large ' + event.block.id)
})
```

## What it does

The server sends a heart at strength 0.5 and a happy villager particle at 2.5. Both packets select the note block bell. Turning off particles removes the block particle list but leaves the main particle in the packet. Appearance and playback remain unverified.
