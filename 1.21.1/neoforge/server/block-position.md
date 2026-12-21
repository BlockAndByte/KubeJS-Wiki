---
title: "Find a block by position"
topic_id: core.server.block-position
kind: guide
folders:
  - server_scripts
examples:
  - core.server.block-position.example1
---

Save this in `kubejs/server_scripts/block-position.js`. Restart Minecraft and open a world.

## Syntax

`level.getBlock(position)`

The example uses the block position one block below the player.

## Example

```javascript
// Identify the block supporting the player when they join.
PlayerEvents.loggedIn(event => {
	// Find the block position one block below the player.
	const pos = event.player.blockPosition().below()

	// Read that position in the player's current level.
	const block = event.player.level.getBlock(pos)

	console.info('Block underfoot ' + block.id)
	console.info('Position matches ' + block.pos.equals(pos))
})
```

## What it does

The log shows the block ID below the player and whether the returned position matches. In the sandstone test world, the ID was `minecraft:sandstone`.

Use `level.getBlock(x, y, z)` to look up a block with three coordinates, or `level.getBlock(position)` if you already have a block position.

## Related calls

| Call | Result |
| --- | --- |
| `level.getBlock(5, 85, 3)` | The block at X 5, Y 85, Z 3. |
| `level.getBlock([5, 85, 3])` | The same position passed as a single argument. |
| `level.getBlock(blockEntity.blockPos)` | The block at the barrel block entity’s position. |
| `blockEntity.getBlock(level)` | The same block when called on the barrel itself. |

## Issues

> In build 381, passing the barrel block entity itself to `level.getBlock` produced an ambiguous Java method error. Passing its `blockPos` property succeeded. You can also select the overload explicitly with `level['getBlock(net.minecraft.world.level.block.entity.BlockEntity)'](blockEntity)`.
