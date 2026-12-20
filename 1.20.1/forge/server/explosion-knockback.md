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

```javascript
// Check explosion knockback timing.
let target
LevelEvents.afterExplosion(event => {
	if (!target) return
	const hit = event.affectedEntities.contains(target)
	event.removeKnockback()
	console.info(
		'callback ' +
			[hit, target.getDeltaMovement().length() === 0].join('/')
	)
})
```

## What it does

The player was in the affected list and had zero velocity when the callback ran.

## Issues

Calling `event.removeKnockback()` during the callback did not prevent the push. After the explosion the player's velocity was nonzero and the hit-player map contained the player. The control without the call gave the same result.
