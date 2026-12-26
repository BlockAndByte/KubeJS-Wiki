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
  - core.server.util-lazy
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Utils.newRandom(seed)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `seed` | `42` | Initial seed for the random sequence. |

`a.nextInt(bound)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `bound` | `100` | Exclusive upper limit for the random integer. |

`b.nextInt(bound)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `bound` | `100` | Exclusive upper limit for the random integer. |

`Utils.random.nextInt(bound)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `bound` | `1` | Exclusive upper limit for the random integer. |

`Utils.randomOf(generator, values)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `generator` | `a` | World generator used for this dimension. |
| `values` | `['stick']` | Collection from which to choose a random element. |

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
