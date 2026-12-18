---
title: Count items by name
topic_id: core.server.util-count
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-count.example
section: Server scripts
related:
  - core.server.util-lazy
  - core.server.util-reset
  - core.server.util-async
  - core.server.util-expire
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
				counts.size +
				' / ' +
				counts.totalCount +
				' / ' +
				counts.keys.size() +
				' / ' +
				counts.values.size() +
				' / ' +
				counts.entries.size())
	)
})
```

## What it does

Counts five sticks and one diamond. There are two keys and six items in total. The entry, key and value collections each have two elements.
