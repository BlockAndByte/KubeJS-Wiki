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
  - core.server.util-reset
  - core.server.util-list
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`counts.set(key, number)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'stick'` | Key to look up or store. |
| `number` | `2` | Number assigned to the key or added to its previous value. |

`counts.add(key, number)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'stick'` | Translation key used to find the localized text. |
| `number` | `3` | Number assigned to the key or added to its previous value. |

`counts.set(key, number)` assigns a count. `counts.add(key, number)` increases it. Compare `size` for distinct keys with `totalCount` for all items.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the new counting map result in counts.
	const counts = Utils.newCountingMap()
	// Entry, count.
	counts.set('stick', 2)
	// Entry, increment.
	counts.add('stick', 3)
	// Entry, increment.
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
