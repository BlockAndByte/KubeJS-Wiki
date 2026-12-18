---
title: Create position vectors
topic_id: core.server.math-vectors
kind: guide
folders:
  - server_scripts
examples:
  - core.server.math-vectors.example
section: Server scripts
related:
  - core.server.math-box
  - core.server.math-matrix
  - core.server.math-lerp
  - core.server.math-limit
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the v3 result in point.
	const point = KMath.v3(1, 2, 3)
	// Store the v3d result in precise.
	const precise = KMath.v3d(4, 5, 6)
	// Store the v3f result in small.
	const small = KMath.v3f(7, 8, 9)
	// Store the v4f result in four.
	const four = KMath.v4f(10, 11, 12, 13)
	console.info('math-vectors ' + (point.x + ' ' + precise.y + ' ' + small.z + ' ' + four.w))
})
```

## What it does

Builds a Minecraft position vector, double and float vectors, and a four-component float vector. The log shows one coordinate from each.
