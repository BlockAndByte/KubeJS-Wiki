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
  - core.server.reg-random
  - core.server.reg-holders
  - core.server.reg-access
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`planks.getRandom(random)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `random` | `Utils.newRandom(7)` | Source of randomness for the selection. |

`planks.getRandom(random)` selects from the tag. Recreate the seeded source for each comparison.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Open the item registry.
	const items = Registry.of('minecraft:item')
	// List the items in the planks tag.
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
