---
title: Read direction yaw
topic_id: core.server.math-direction-yaw
kind: guide
folders:
  - server_scripts
examples:
  - core.server.math-direction-yaw.example
section: Server scripts
related:
  - core.server.world-center
  - core.server.world-offset
  - core.server.math-direction-pitch
  - core.server.math-direction-steps
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Read `d.yaw` to get the horizontal angle of the east direction.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the Direction Java class.
	const D = Java.loadClass('net.minecraft.core.Direction')
	// Select the east direction.
	const d = D.EAST
	console.info('math-direction-yaw ' + d.yaw)
})
```

## What it does

The east direction reports yaw 270.
