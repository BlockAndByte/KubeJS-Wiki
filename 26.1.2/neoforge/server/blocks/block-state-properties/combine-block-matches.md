---
title: Combine block matches without counting duplicates
topic_id: core.server.combine-block-matches
kind: guide
folders:
  - server_scripts
examples:
  - core.server.combine-block-matches.example
section: Server scripts
related:
  - core.server.guide-light-glass-skylight
  - core.server.guide-light-stone-solid
  - core.server.count-matching-blocks
  - core.server.list-block-states
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click tuff with your main hand and check the server log.

## Syntax

`new Either(predicates)` combines the oak and birch filters. Repeating oak tests whether `.blocks` contains duplicate entries.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:tuff'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`Block.getBlock('minecraft:birch_log')`

## Example

```javascript
// Run the example when a player right-clicks tuff.
// Match minecraft:tuff, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:tuff', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Load the block state predicate class.
	const Predicate = Java.loadClass('dev.latvian.mods.kubejs.block.state.BlockStatePredicate')
	// Match oak logs.
	const oak = Predicate.fromString('minecraft:oak_log')
	// Load the class that accepts any matching predicate.
	const Either = Java.loadClass('dev.latvian.mods.kubejs.block.state.BlockStatePredicate$OrMatch')
	// Match birch logs.
	const birch = Predicate.fromString('minecraft:birch_log')
	// Include oak twice to check how duplicates are handled.
	const both = new Either([oak,birch,oak])
	console.info('RESULT distinctlogs.both ' + [both.blocks.size(),both.blocks.contains(Block.getBlock('minecraft:birch_log')),both.blocks.contains(Block.getBlock('minecraft:stone'))].join('/'))
})
```

## What it does

The log shows `2/true/false`. The collection contains two distinct blocks. Birch is included and stone is excluded.
