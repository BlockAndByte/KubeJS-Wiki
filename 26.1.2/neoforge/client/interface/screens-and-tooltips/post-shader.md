---
title: Apply and clear a screen shader
topic_id: core.client.post-shader
kind: guide
folders:
  - client_scripts
examples:
  - core.client.post-shader.example
section: Client scripts
related:
  - core.client.right-debug
  - core.client.add-an-item-tooltip-line
  - core.startup.menu-screen-event
---

**Folder** [`kubejs/client_scripts/`](../../index.md)

Run this example in a fresh session to see two short effects after joining a world.

## Syntax

Assign an effect ID to `event.client.activePostShader` or `event.player.activePostShader`. Setting it to `null` clears the effect, even if another shader was active before this example.

## Example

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

The test captured inverted world colors after tick 25, a blurred world after tick 36 and a clear view after tick 47. The crosshair and hearts remained sharp throughout.

The client and player both change the same screen effect. Assigning blur replaces invert. Assigning `null` clears the effect. The health icons stay sharp. The counter runs once per script load.
