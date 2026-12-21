---
title: Count distinct blocks across matching states
topic_id: core.server.count-matching-blocks
kind: guide
folders:
  - server_scripts
examples:
  - core.server.count-matching-blocks.example
section: Server scripts
related:
  - core.server.guide-light-stone-solid
  - core.server.combine-block-matches
  - core.server.list-block-states
  - core.server.guide-light-glowstone-emission
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click tuff with your main hand and check the server log.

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
	// Load the block state predicate class.
	const Predicate = Java.loadClass('dev.latvian.mods.kubejs.block.state.BlockStatePredicate')
	// Match every orientation of an oak log.
	const oak = Predicate.fromString('minecraft:oak_log')
	console.info('RESULT distinctlogs.oak ' + [oak.blockStates.size(),oak.blocks.size(),oak.blocks.contains(Block.getBlock('minecraft:oak_log'))].join('/'))
})
```

## What it does

The log shows `3/1/true`. All three axis states belong to one block, and that block is an oak log.
