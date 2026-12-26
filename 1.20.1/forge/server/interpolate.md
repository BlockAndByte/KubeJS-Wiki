---
title: "Interpolate between numbers"
topic_id: core.server.interpolate
kind: guide
folders:
  - server_scripts
examples:
  - core.server.interpolate.example1
---

Look for `interpolate` in the log.

Save this in `kubejs/server_scripts/interpolate.js`. Start the server.

## Syntax

`k.lerp(fraction, start, end)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `fraction` | `1.5` | Progress from the start to the end. |
| `start` | `0` | Value at a fraction of zero. |
| `end` | `10` | Value at a fraction of one. |

The fraction comes first. `clampedLerp` limits it to the range from zero through one.

## Example

```javascript
// Interpolate between numbers.
ServerEvents.loaded(event => {
	// Use k as a short name for KMath.
	const k = KMath
	console.info(
		'interpolate linear ' +
			[
				// Interpolate between numbers.
				k.lerp(1.5, 0, 10),
				// Interpolate between numbers.
				k.clampedLerp(1.5, 0, 10),
				// Interpolate between numbers.
				k.clampedLerp(-1, 0, 10),
				// Interpolate between numbers.
				k.map(5, 0, 10, 10, 30)
			].join('/')
	)
})
```

## What it does

For endpoints zero and ten, `KMath.lerp(1.5, 0, 10)` returned 15. Using `clampedLerp` with the same arguments stopped at ten. Mapping five from the interval zero through ten to the interval ten through thirty returned twenty.
