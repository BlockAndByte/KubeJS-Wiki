---
layout: wiki
title: "Count the command player’s active effects"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Restart the server, join as a player and run `/garden_status`. Check the server log. Use one command example at a time.

```javascript
// Register the public command and its handler.
ServerEvents.basicPublicCommand('garden_status', event => {
	console.info(
		'Count the command players active effects = ' +
			event.getPlayer().getPotionEffects().getActive().size()
	)
})
```

## What it does

Prints the current number of active effects. A player without effects returned zero.
