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

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`AABB.ofSize(width, height, depth)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `width` | `2` | Horizontal size of the area. |
| `height` | `3` | Vertical size of the area. |
| `depth` | `4` | Depth of the area. |

`AABB.ofSize(center, width, height, depth)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `center` | `KMath.v3(10, 10, 10)` | Midpoint around which the box is built. |
| `width` | `2` | Horizontal size of the area. |
| `height` | `3` | Vertical size of the area. |
| `depth` | `4` | Depth of the area. |

Runs when the server finishes loading.

`AABB.ofSize(2, 3, 4)` Width, height, depth.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Minimum X, minimum Y, minimum Z, maximum X, maximum Y, maximum Z.
	const a = AABB.of(0, 0, 0, 2, 3, 4)
	// Center this box on the origin.
	// Width, height, depth.
	const b = AABB.ofSize(2, 3, 4)
	// AABB.ofSize: center, width, height, depth. KMath.v3: x, y, z.
	const c = AABB.ofSize(KMath.v3(10, 10, 10), 2, 3, 4)
	console.info('math-box ' + (a + ' ' + b + ' ' + c))
})
```

## What it does

`of` uses two corners. `ofSize` centers the same dimensions at the origin or at a supplied position. The third box spans X from 9 to 11.
