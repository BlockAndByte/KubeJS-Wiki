---
title: "Find the shortest angular difference"
topic_id: core.server.angle-difference
kind: guide
folders:
  - server_scripts
examples:
  - core.server.angle-difference.example1
---

Look for `angle-difference` in the log.

Save this in `kubejs/server_scripts/angle-difference.js`. Start the server.

## Syntax

`KMath.degreesDifference(start, end)`

Read the signed shortest turn in degrees. `approachDegrees(start, end, step)` limits the turn to the supplied step.

## Example

```javascript
// Find the shortest angular difference.
ServerEvents.loaded(event => {
	// Use k as a short name for KMath.
	const k = KMath
	console.info(
		'angle-difference degrees ' +
			[
				k.deg(k.PI),
				k.rad(180) === k.PI,
				k.wrapDegrees(180),
				// Find the shortest angular difference.
				k.degreesDifference(170, -170),
				// Find the shortest angular difference.
				k.rotateIfNecessary(0, 50, 20),
				// Find the shortest angular difference.
				k.approachDegrees(170, -170, 5)
			].join('/')
	)
})
```

## What it does

Calling `KMath.degreesDifference(170, -170)` returned 20 degrees. Moving five degrees along that path with `KMath.approachDegrees(170, -170, 5)` returned 175. Wrapping 180 returned minus 180.
