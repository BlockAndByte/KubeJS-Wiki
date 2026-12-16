---
layout: wiki
title: "Convert degrees and radians"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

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
				KMath.degreesDifference(350, 10))
	)
})
```

## What it does

Converts 180 degrees to π radians and back, wraps 370 to 10 degrees, and measures a 20-degree turn across zero.
