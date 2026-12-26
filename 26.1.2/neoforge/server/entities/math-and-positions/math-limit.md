---
title: Limit and round numbers
topic_id: core.server.math-limit
kind: guide
folders:
  - server_scripts
examples:
  - core.server.math-limit.example
section: Server scripts
related:
  - core.server.math-vectors
  - core.server.math-lerp
  - core.server.world-center
  - core.server.world-offset
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`KMath.floor(floor)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `floor` | `-1.5` | Number to round down to an integer. |

Runs when the server finishes loading.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'math-limit ' +
			(KMath.floor(-1.5) +
				' ' +
				KMath.ceil(-1.5) +
				' ' +
				// Value, min, max.
				KMath.clamp(12, 0, 10) +
				' ' +
				KMath.isPowerOfTwo(8) +
				' ' +
				KMath.isPowerOfTwo(9))
	)
})
```

## What it does

Rounds −1.5 down and up, limits 12 to the range 0–10, and checks whether 8 and 9 are powers of two.
