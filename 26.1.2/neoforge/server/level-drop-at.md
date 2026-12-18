---
title: Drop a diamond hoe relative to a player
topic_id: core.server.level-drop-at
kind: guide
folders:
  - server_scripts
examples:
  - core.server.level-drop-at.example
section: Server scripts
related:
  - core.server.level-flash
  - core.server.level-create-reason
  - core.server.level-barrel
  - core.server.level-nearby
---

**Folder** [`kubejs/server_scripts/`](index.md)

**Use a test world.** This creates a diamond hoe on each click. Right-click a mossy stone bricks with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:mossy_stone_bricks', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Load the Vec3 Java class.
	const Vec = Java.loadClass('net.minecraft.world.phys.Vec3')
	// Store the of result in item.
	const item = player.spawnAtLocation(Item.of('minecraft:diamond_hoe'), new Vec(0, 1, 0))
	console.info('level-drop-at ' + (item.item.id + ' / ' + (item.y - player.y)))
})
```

## What it does

The vector is relative to the player. The test found a diamond hoe item entity one block above the player’s position.

Pass an offset from the entity. For example, `(1, 0.5, -1)` placed the item one block east, half a block up and one block north of a pig. Passing an empty stack returned `null`.
