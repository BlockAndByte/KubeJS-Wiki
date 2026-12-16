---
layout: wiki
title: "Count items by name"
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
	console.info(
		'util-count ' +
			(counts.get('stick') +
				' / ' +
				counts.getSize() +
				' / ' +
				counts.getTotalCount() +
				' / ' +
				counts.getKeys().size() +
				' / ' +
				counts.getValues().size() +
				' / ' +
				counts.getEntries().size())
	)
})
```

## What it does

Counts five sticks and one diamond. There are two keys and six items in total. The entry, key and value collections each have two elements.
