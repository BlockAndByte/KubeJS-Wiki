---
title: "Cancel an explosion"
topic_id: core.server.cancel-explosion
kind: guide
folders:
  - server_scripts
examples:
  - core.server.cancel-explosion.example1
---

Save this in `kubejs/server_scripts/cancel-explosion.js`. Start the server.

## Syntax

`event.cancel()`

Cancel the first explosion in `LevelEvents.beforeExplosion`. The next one can reach `LevelEvents.afterExplosion`.

## Example

```javascript
// Block the first explosion after scripts load.
let blocked = false

// Cancel only the first attempt.
LevelEvents.beforeExplosion(event => {
	if (!blocked) {
		blocked = true
		console.info('Explosion canceled')
		// Stop only the first explosion.
		event.cancel()
	}
})

// Report explosions that actually happened.
LevelEvents.afterExplosion(event => {
	console.info('Explosion completed')
})
```

## What it does

The first explosion is canceled and only the second reaches the after callback. Log the cancellation before calling `event.cancel()`. Code immediately after that call did not run.
