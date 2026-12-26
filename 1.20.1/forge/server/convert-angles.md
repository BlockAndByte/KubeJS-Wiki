---
title: "Convert degrees and radians"
topic_id: core.server.convert-angles
kind: guide
folders:
  - server_scripts
examples:
  - core.server.convert-angles.example1
---

Look for `convert-angles` in the log.

Save this in `kubejs/server_scripts/convert-angles.js`. Start the server.

## Syntax

`k.rad(degrees)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `degrees` | `180` | Angle in degrees to convert to radians. |

`k.deg(radians)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `radians` | `k.PI` | Angle in radians to convert to degrees. |

Convert degrees to radians. Use `KMath.deg(radians)` for the reverse conversion.

## Example

```javascript
// Convert degrees and radians.
ServerEvents.loaded(event => {
	// Use k as a short name for KMath.
	const k = KMath
	console.info(
		'convert-angles degrees ' +
			[
				k.deg(k.PI),
				k.rad(180) === k.PI,
				k.wrapDegrees(180),
				// Convert degrees and radians.
				k.degreesDifference(170, -170),
				// Convert degrees and radians.
				k.rotateIfNecessary(0, 50, 20),
				// Convert degrees and radians.
				k.approachDegrees(170, -170, 5)
			].join('/')
	)
	console.info(
		'convert-angles pi ' + [typeof Math.PI, typeof KMath.PI].join('/')
	)
})
```

## What it does

Calling `KMath.rad(180)` returned `KMath.PI`, and `KMath.deg(KMath.PI)` returned 180.

## Issues

> `Math.PI` was undefined in this build. Use `KMath.PI` for the numeric constant.
