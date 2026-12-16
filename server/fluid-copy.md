---
layout: wiki
title: "Copy a fluid stack"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the water result in water.
	const water = Fluid.water(250)
	// Store the copy result in copy.
	const copy = water.copy(500)
	console.info('fluid-copy ' + (water.getAmount() + ' ' + copy.getAmount() + ' ' + copy.getId()))
})
```

## What it does

Copies a 250 mB water stack into a 500 mB stack. The original stays at 250 mB.
