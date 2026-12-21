---
title: Clear a counting map
topic_id: core.server.util-reset
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-reset.example
section: Server scripts
related:
  - core.server.util-list
  - core.server.util-count
  - core.server.convert-json-java-nbt
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`counts.forEach(callback)` visits each entry. `counts.clear()` then removes every entry.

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
	// Set the initial seen value.
	let seen = 0
	counts.forEach(entry => seen++)
	counts.clear()
	console.info('util-reset ' + (seen + ' / ' + counts.size + ' / ' + counts.totalCount))
})
```

## What it does

Visits both entries, clears the counts, then reads zero for both the number of keys and the total count.
