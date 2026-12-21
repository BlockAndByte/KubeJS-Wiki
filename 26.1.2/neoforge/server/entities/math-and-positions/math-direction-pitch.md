---
title: Read the pitch of a direction
topic_id: core.server.math-direction-pitch
kind: guide
folders:
  - server_scripts
examples:
  - core.server.math-direction-pitch.example
section: Server scripts
related:
  - core.server.world-offset
  - core.server.math-direction-yaw
  - core.server.math-direction-steps
  - core.server.math-direction-index
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Compare `pitch` on the up, east and down direction constants.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the Direction Java class.
	const D = Java.loadClass('net.minecraft.core.Direction')
	// Select the east direction.
	const d = D.EAST
	console.info(
		'math-direction-pitch ' +
			(D.UP.pitch + ' / ' + d.pitch + ' / ' + D.DOWN.pitch)
	)
})
```

## What it does

The pitch accessor returns 180 for up, 90 for east and 0 for down.
