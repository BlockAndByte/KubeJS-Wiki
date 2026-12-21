---
title: Rotate and mirror a stair state
topic_id: core.server.rotate-mirror-stairs
kind: guide
folders:
  - server_scripts
examples:
  - core.server.rotate-mirror-stairs.example
section: Server scripts
related:
  - core.server.block-facing
  - core.server.guide-light-stone-dampening
  - core.server.world-states
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click oak stairs with your main hand and check the server log.

## Syntax

Call `rotate(rotation)` and `mirror(mirror)` on the default stair state. The starting direction comes from that default, even when the placed stair faces another way.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:oak_stairs'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.block.block.defaultBlockState()` Work with the default state so the starting direction is predictable.

## Example

```javascript
// Run the check when a player uses oak stairs.
// Match minecraft:oak_stairs, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:oak_stairs', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Load the vanilla rotation and mirror options.
	const Rotation = Java.loadClass('net.minecraft.world.level.block.Rotation')
	// Choose the mirror plane for north and south.
	const Mirror = Java.loadClass('net.minecraft.world.level.block.Mirror')
	// Read the facing property from an oak stair.
	const facing = Java.loadClass('net.minecraft.world.level.block.StairBlock').FACING
	// Work with the default state so the starting direction is predictable.
	const start = event.block.block.defaultBlockState()
	// Turn the state without placing it.
	const east = start.rotate(Rotation.CLOCKWISE_90)
	console.info('RESULT stairturn.turn ' + [start.getValue(facing).name(), east.getValue(facing).name()].join('/'))
	console.info('RESULT stairturn.mirror ' + [start.mirror(Mirror.LEFT_RIGHT).getValue(facing).name(), east.mirror(Mirror.FRONT_BACK).getValue(facing).name()].join('/'))
	console.info('RESULT stairturn.reverse ' + east.rotate(Rotation.COUNTERCLOCKWISE_90).equals(start))
})
```

## What it does

The script uses the default oak stair state, which faces north. A clockwise quarter turn produces east. The two mirror operations turn north to south and east to west. Reversing the quarter turn returns the starting state. The stairs in the world stay in place.
