---
title: Create identity matrices
topic_id: core.server.math-matrix
kind: guide
folders:
  - server_scripts
examples:
  - core.server.math-matrix.example
section: Server scripts
related:
  - core.server.math-angle
  - core.server.math-box
  - core.server.math-vectors
  - core.server.math-lerp
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the m3f result in a.
	const a = KMath.m3f()
	// Store the m4f result in b.
	const b = KMath.m4f()
	// Store the quaternion result in q.
	const q = KMath.quaternion(0, 0, 0, 1)
	console.info('math-matrix ' + (a.m00() + ' ' + a.m01() + ' ' + b.m33() + ' ' + q.w))
})
```

## What it does

Reads diagonal and off-diagonal entries from the new matrices and the last component of a quaternion. The values are 1, 0, 1 and 1.
