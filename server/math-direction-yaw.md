---
layout: wiki
title: "Read direction yaw"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the Direction Java class.
	const D = Java.loadClass('net.minecraft.core.Direction')
	// Read d for use below.
	const d = D.EAST
	console.info('math-direction-yaw ' + d.getYaw())
})
```

## What it does

The east direction reports yaw 270.
