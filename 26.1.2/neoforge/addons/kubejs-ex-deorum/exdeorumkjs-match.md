---
title: Match a block state against a block ID
topic_id: addon.kubejs-ex-deorum.exdeorumkjs-match
kind: guide
addon_id: kubejs-ex-deorum
folders:
  - server_scripts
examples:
  - addon.kubejs-ex-deorum.exdeorumkjs-match.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Compare two vanilla blocks with the same Ex Deorum predicate.

## Syntax

`ExDeorumKJS.block(id)` Pass the block ID, then call `.test(state)` on the predicate with a block state.

## Example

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
