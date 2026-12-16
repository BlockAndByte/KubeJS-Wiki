---
layout: wiki
title: "Read tag keys for water"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the fluid result in obj.
	const obj = Fluid.water(500).getFluid()
	console.info('Read tag keys for water = ' + (obj.getTagKeys().size() > 0))
})
```

## What it does

The returned list contains at least one tag key. The exact size depends on the pack.
