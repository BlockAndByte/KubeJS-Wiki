---
title: Select an item with a seed
topic_id: core.server.reg-random
kind: guide
folders:
  - server_scripts
examples:
  - core.server.reg-random.example
section: Server scripts
related:
  - core.server.reg-painting-asset
  - core.server.reg-sample
  - core.server.reg-song-signal
  - core.server.reg-song-description
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the of result in items.
	const items = Registry.of('minecraft:item')
	console.info(
		'reg-random ' +
			[
				items.containsValue(items.random),
				items.getId(items.getRandom(Utils.newRandom(7))),
				items.getId(items.getRandom(Utils.newRandom(7)))
			].join(' / ')
	)
})
```

## What it does

The unseeded pick belonged to the item registry. Starting two independent random sources with the same seed selected the same ID in the test pack.
