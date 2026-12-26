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
  - core.server.reg-sample
  - core.server.reg-entry
  - core.server.reg-holders
  - core.server.reg-access
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`items.getRandom(random)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `random` | `Utils.newRandom(7)` | Source of randomness for the selection. |

`items.getRandom(random)` uses a random source. A fresh source with the same seed repeated the choice on the same registry.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Open the item registry.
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
