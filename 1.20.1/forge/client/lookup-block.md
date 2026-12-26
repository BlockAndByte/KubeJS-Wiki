---
title: "Find a client block by position"
topic_id: core.client.lookup-block
kind: guide
folders:
  - client_scripts
examples:
  - core.client.lookup-block.example1
---

Save this in `kubejs/client_scripts/lookup-block.js`. Restart Minecraft.

## Syntax

`Client.level.getBlock(pos)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `pos` | `pos` | Block position in the level. |

`Client.level.getBlock(x, y, z)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `x` | `pos.x` | X coordinate. |
| `y` | `pos.y` | Y coordinate. |
| `z` | `pos.z` | Z coordinate. |

Pass the block position or supply X, Y and Z separately. Compare the positions after login.

## Example

```javascript
// Compare two ways of looking up the player's block when joining a world.
ClientEvents.loggedIn(event => {
	// Read the block position at the player's feet.
	const pos = Client.player.block.pos
	// Pass the position as one argument.
	const block = Client.level.getBlock(pos)
	// Pass the east-west coordinate, height and north-south coordinate separately.
	const other = Client.level.getBlock(pos.x, pos.y, pos.z)
	console.info('same ' + block.pos.equals(other.pos))
})
```

## What it does

Join a world and look for `same true` in the client log. Passing one block position or its three coordinates returned blocks at the same location. A separate check after joining also confirmed that both lookups returned the same block ID. When starting from a chest block entity, pass `tile.blockPos`. Passing the block entity directly was ambiguous on the client. Passing its position returned the chest and the same block entity.
