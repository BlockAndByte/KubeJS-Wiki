---
title: Search for a chicken in the player’s line of sight
topic_id: core.server.player-menu-ray
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-menu-ray.example
section: Server scripts
related:
  - core.server.player-speed-read
  - core.server.player-stage
  - core.server.player-ray
  - core.server.player-spawn
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a light gray concrete with your main hand. Read the result in the server log.

```javascript
// Match minecraft:light_gray_concrete, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:light_gray_concrete', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	console.info(
		'player-menu-ray ' +
			// Reach, entity filter.
			(player.rayTraceEntity(5, entity => String(entity.type) === 'minecraft:chicken') !=
				null)
	)
})
```

## What it does

Checks for a chicken along the player’s view direction within five blocks. A chicken two blocks ahead at eye height returned `true`. The check returned `false` without a target.

The closest matching animal won even when the farther animal spawned first. A cow-only filter found a cow behind a stone wall. If the target must be visible, check `player.hasLineOfSight(target)` separately.
