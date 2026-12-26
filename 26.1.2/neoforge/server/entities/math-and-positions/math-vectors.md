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

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`KMath.v3(x, y, z)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `x` | `1` | Component of the vector along this axis. |
| `y` | `2` | Component of the vector along this axis. |
| `z` | `3` | Component of the vector along this axis. |

Runs when the server finishes loading.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// X, y, z.
	const point = KMath.v3(1, 2, 3)
	// X, y, z.
	const precise = KMath.v3d(4, 5, 6)
	// X, y, z.
	const small = KMath.v3f(7, 8, 9)
	// X, y, z, w.
	const four = KMath.v4f(10, 11, 12, 13)
	console.info('math-vectors ' + (point.x + ' ' + precise.y + ' ' + small.z + ' ' + four.w))
})
```

## What it does

Builds a Minecraft position vector, double and float vectors, and a four-component float vector. The log shows one coordinate from each.
