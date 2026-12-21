---
title: Check the jump statistic
topic_id: core.server.stat-jump
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stat-jump.example
section: Server scripts
related:
  - core.server.player-stat-add
  - core.server.stat-blocks
  - core.server.stat-items
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

## Syntax

Resolve the registered `Stats.JUMP` key with `Utils.getStat`. Compare `stats.get(jump)` with `stats.jumps` for the clicking player.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:emerald_block'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

## Example

```javascript
// Match minecraft:emerald_block, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:emerald_block', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Get player from this event.
	const player = event.player
	// Access the player’s statistics.
	const stats = player.stats
	// Load the Stats Java class.
	const jump = Utils.getStat(Java.loadClass('net.minecraft.stats.Stats').JUMP)
	console.info('stat-jump ' + [stats.get(jump), stats.jumps].join(' / '))
})
```

## What it does

The registered jump statistic and the jump helper both returned zero for the test player.
