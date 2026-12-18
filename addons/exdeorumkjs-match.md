---
layout: wiki
title: "Match a block state against a block ID"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Compare two vanilla blocks with the same Ex Deorum predicate.

```javascript
// Run after the player enters the world.
PlayerEvents.loggedIn(event => {
	// Access the default block states.
	const blocks = Java.loadClass('net.minecraft.world.level.block.Blocks')
	// Match stone by its registry ID.
	const stoneMatch = ExDeorumKJS.block('minecraft:stone')
	console.info('Stone and dirt match ' + stoneMatch.test(blocks.STONE.defaultBlockState()) + '/' + stoneMatch.test(blocks.DIRT.defaultBlockState()))
})
```

## What it does

The predicate accepts the default stone state and rejects the default dirt state.
