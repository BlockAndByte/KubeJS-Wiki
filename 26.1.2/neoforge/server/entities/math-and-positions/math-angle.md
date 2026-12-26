---
title: Convert degrees and radians
topic_id: core.server.math-angle
kind: guide
folders:
  - server_scripts
examples:
  - core.server.math-angle.example
section: Server scripts
related:
  - core.server.math-turn
  - core.server.math-blockbox
  - core.server.math-box
  - core.server.math-matrix
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`KMath.wrapDegrees(wrapDegrees)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `wrapDegrees` | `370` | Angle in degrees to normalize. |

Runs when the server finishes loading.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'math-angle ' +
			(KMath.rad(180) +
				' ' +
				KMath.deg(Math.PI) +
				' ' +
				KMath.wrapDegrees(370) +
				' ' +
				// Current, target.
				KMath.degreesDifference(350, 10))
	)
})
```

## What it does

Converts 180 degrees to π radians and back, wraps 370 to 10 degrees, and measures a 20-degree turn across zero.
