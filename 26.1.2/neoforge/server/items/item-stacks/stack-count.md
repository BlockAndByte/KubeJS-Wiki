---
title: Copy a stack with a new count
topic_id: core.server.stack-count
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-count.example
section: Server scripts
related:
  - core.server.stack-compare-values
  - core.server.stack-ingredient
  - core.server.stack-copy
  - core.server.stack-types
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const single = Item.of('minecraft:stick')
	// Store the with count result in pair.
	const pair = single.withCount(2)
	console.info(
		'counts ' +
			single.getCount() +
			' ' +
			pair.getCount() +
			' ' +
			pair.equalsIgnoringCount(single) +
			' ' +
			pair.areItemsEqual(single) +
			' ' +
			pair.areComponentsEqual(single)
	)
})
```

## What it does

The original held one stick and the copy held two. All three comparison methods returned true. Read the number with `getCount()`.
