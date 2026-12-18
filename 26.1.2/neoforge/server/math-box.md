---
title: Create a bounding box
topic_id: core.server.math-box
kind: guide
folders:
  - server_scripts
examples:
  - core.server.math-box.example
section: Server scripts
related:
  - core.server.math-blockbox
  - core.server.math-angle
  - core.server.math-matrix
  - core.server.math-vectors
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the of result in a.
	const a = AABB.of(0, 0, 0, 2, 3, 4)
	// Store the of size result in b.
	const b = AABB.ofSize(2, 3, 4)
	// Store the v3 result in c.
	const c = AABB.ofSize(KMath.v3(10, 10, 10), 2, 3, 4)
	console.info('math-box ' + (a + ' ' + b + ' ' + c))
})
```

## What it does

`of` uses two corners. `ofSize` centers the same dimensions at the origin or at a supplied position. The third box spans X from 9 to 11.
