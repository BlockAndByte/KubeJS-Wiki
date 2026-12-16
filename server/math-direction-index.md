---
layout: wiki
title: "Read two direction indices"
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
	console.info('math-direction-index ' + (d.getHorizontalIndex() + ' / ' + d.getIndex()))
})
```

## What it does

East has horizontal index 3 and full direction index 5.
