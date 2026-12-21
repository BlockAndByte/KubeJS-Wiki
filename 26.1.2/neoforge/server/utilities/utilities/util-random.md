---
title: Repeat a random sequence
topic_id: core.server.util-random
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-random.example
section: Server scripts
related:
  - core.server.util-expire
  - core.server.util-lazy
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Utils.newRandom(seed)` creates a seeded generator. `nextInt(bound)` excludes the upper bound. `Utils.randomOf(generator, values)` picks from a collection.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the new random result in a.
	const a = Utils.newRandom(42)
	// Store the new random result in b.
	const b = Utils.newRandom(42)
	console.info(
		'util-random ' +
			(a.nextInt(100) +
				' / ' +
				b.nextInt(100) +
				' / ' +
				Utils.random.nextInt(1) +
				' / ' +
				// Source, choices.
				Utils.randomOf(a, ['stick']))
	)
})
```

## What it does

Two generators seeded with 42 returned the same first number. A bound of one only allows zero. Picking from a one-entry list returned that entry.
