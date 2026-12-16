---
layout: wiki
title: "Read light and sky access"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an oak log with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:oak_log', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.getBlock()
	console.info(
		'world-light ' +
			(block.getLight() +
				' / ' +
				block.getSkyLight() +
				' / ' +
				block.getBlockLight() +
				' / ' +
				block.getCanSeeSky() +
				' / ' +
				block.canSeeSkyFromBelowWater())
	)
})
```

## What it does

Reads combined, sky and block light, followed by two sky visibility checks. An exposed test log gave 15, 15, 0 and two true results.
