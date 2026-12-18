---
title: Read the step vector of a direction
topic_id: core.server.math-direction-steps
kind: guide
folders:
  - server_scripts
examples:
  - core.server.math-direction-steps.example
section: Server scripts
related:
  - core.server.math-direction-yaw
  - core.server.math-direction-pitch
  - core.server.math-direction-index
  - core.server.math-block
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the Direction Java class.
	const D = Java.loadClass('net.minecraft.core.Direction')
	// Read d for use below.
	const d = D.EAST
	console.info('math-direction-steps ' + [d.x, d.y, d.z].join(', '))
})
```

## What it does

East has a positive X step and zero Y and Z steps.
