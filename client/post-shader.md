---
layout: wiki
title: "Apply and clear a screen shader"
section: Client scripts
---

**Folder** [`kubejs/client_scripts/`](index.md)

Run this example in a fresh session to see two short effects after joining a world.

```javascript
// Count ticks while the player is in a world
let ticks = 0
// Change the effect at each checkpoint
ClientEvents.tick(event => {
	if (!event.player) return
	ticks++
	// Get the running client
	const game = event.client
	// Invert the scene
	if (ticks === 25) game.activePostShader = 'minecraft:invert'
	// Switch to blur
	if (ticks === 36) event.player.activePostShader = 'minecraft:blur'
	// Restore the normal view
	if (ticks === 47) game.activePostShader = null
})
```

## What it does

The client and player both change the same screen effect. Assigning blur replaces invert. Assigning `null` clears the effect. The health icons stay sharp. The counter runs once per script load.
