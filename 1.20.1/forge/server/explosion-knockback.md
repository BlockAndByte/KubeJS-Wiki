---
title: "Check explosion knockback timing"
topic_id: core.server.explosion-knockback
kind: guide
folders:
  - server_scripts
examples:
  - core.server.explosion-knockback.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/explosion-knockback.js`

This requires a client to send `timing` before an explosion. The example does not trigger an explosion or clear the inventory.

## Syntax

`event.removeKnockback()`

The `timing` packet identifies the player to observe. The listener checks velocity during an explosion. The later velocity measurement below came from the separate test harness.

## Example

```javascript
// Check explosion knockback timing.
let target
// Inspect affected entities during the explosion.
LevelEvents.afterExplosion(event => {
	if (!target) return
	// Check whether the selected player is in the list.
	const hit = event.affectedEntities.contains(target)
	// Try to suppress knockback.
	event.removeKnockback()
	console.info(
		'callback ' +
			[hit, target.getDeltaMovement().length() === 0].join('/')
	)
})

// Listen for the timing packet and remember the sending player.
NetworkEvents.dataReceived('timing', event => {
	// Identify the sender.
	const p = event.player
	target = p
})
```

## What it does

The player was in the affected list and had zero velocity when the callback ran.

## Issues

> Calling `event.removeKnockback()` during the callback did not prevent the push. After the explosion the player's velocity was nonzero and the hit-player map contained the player. The control without the call gave the same result.
