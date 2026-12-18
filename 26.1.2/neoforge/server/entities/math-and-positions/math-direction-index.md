---
title: Read two direction indices
topic_id: core.server.math-direction-index
kind: guide
folders:
  - server_scripts
examples:
  - core.server.math-direction-index.example
section: Server scripts
related:
  - core.server.math-direction-pitch
  - core.server.math-direction-steps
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
	console.info('math-direction-index ' + (d.horizontalIndex + ' / ' + d.index))
})
```

## What it does

East has horizontal index 3 and full direction index 5.
