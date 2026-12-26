---
title: Interpolate between values
topic_id: core.server.math-lerp
kind: guide
folders:
  - server_scripts
examples:
  - core.server.math-lerp.example
section: Server scripts
related:
  - core.server.math-matrix
  - core.server.math-vectors
  - core.server.math-limit
  - core.server.world-center
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`KMath.lerp(fraction, start, end)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `fraction` | `0.25` | Progress from the start to the end. |
| `start` | `10` | Value at a fraction of zero. |
| `end` | `30` | Value at a fraction of one. |

Runs when the server finishes loading.

`KMath.lerp(0.25, 10, 30)` Fraction, start, end.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'math-lerp ' +
			// Fraction, start, end.
			(KMath.lerp(0.25, 10, 30) +
				' ' +
				// Fraction, start, end.
				KMath.clampedLerp(2, 10, 30) +
				' ' +
				// Value, input minimum, input maximum, output minimum, output maximum.
				KMath.map(5, 0, 10, 20, 40))
	)
})
```

## What it does

A quarter of the way from 10 to 30 is 15. The clamped version stops at 30 when the first argument exceeds one. Mapping the middle of 0–10 to 20–40 gives 30.
