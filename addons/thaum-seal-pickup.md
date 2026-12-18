---
layout: wiki
title: "Get the Collect seal"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Look up the Collect seal using its registry identifier.

```javascript
// Run once on the first player tick after the script loads.
let sealpickupChecked = false

// Look up the Collect seal using its registry identifier.
PlayerEvents.tick(event => {
	if (sealpickupChecked) return
	sealpickupChecked = true
	// Get a stack of the pickup seal.
	const seal = Golems.getSealStack('thaumaturge:pickup')
	console.info('Pickup seal ' + seal.id + '/' + seal.getCount())
})
```

## What it does

The Collect seal uses pickup as its lookup key. The returned stack contains one seal.
