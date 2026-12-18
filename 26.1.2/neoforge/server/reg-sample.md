---
title: Sample entries from a tag
topic_id: core.server.reg-sample
kind: guide
folders:
  - server_scripts
examples:
  - core.server.reg-sample.example
section: Server scripts
related:
  - core.server.reg-entry
  - core.server.reg-painting-asset
  - core.server.reg-random
  - core.server.reg-song-signal
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the of result in items.
	const items = Registry.of('minecraft:item')
	// Store the values result in planks.
	const planks = items.getValues('#minecraft:planks')
	console.info(
		'reg-sample ' +
			[
				planks.containsValue(planks.random),
				items.getId(planks.getRandom(Utils.newRandom(7))),
				items.getId(planks.getRandom(Utils.newRandom(7)))
			].join(' / ')
	)
})
```

## What it does

Checks that a random choice belongs to the tag. Two fresh random sources with the same seed returned the same plank ID.
