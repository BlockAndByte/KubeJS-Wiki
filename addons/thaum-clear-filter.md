---
layout: wiki
title: "Clear a tube filter"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Remove the selected aspect from a copy of a tube filter.

```javascript
// Remove the selected aspect from a copy of a tube filter.
PlayerEvents.loggedIn(event => {
	// Select Aer.
	const filter = Essentia.withAspectFilter(Item.of('thaumaturge:tube_filter'), 'thaumaturge:aer')
	// Clear the selection on a copy.
	const blank = Essentia.withAspectFilter(filter, null)
	console.info('Filter cleared ' + (Essentia.aspectFilter(blank) == null))
})
```

## What it does

The new filter has no selected aspect.
