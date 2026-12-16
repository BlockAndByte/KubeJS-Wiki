---
layout: wiki
title: "Clear a counting map"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the new counting map result in counts.
	const counts = Utils.newCountingMap()
	counts.set('stick', 2)
	counts.add('stick', 3)
	counts.add('diamond', 1)
	// Set the initial seen value.
	let seen = 0
	counts.forEach(entry => seen++)
	counts.clear()
	console.info('util-reset ' + (seen + ' / ' + counts.getSize() + ' / ' + counts.getTotalCount()))
})
```

## What it does

Visits both entries, clears the counts, then reads zero for both the number of keys and the total count.
