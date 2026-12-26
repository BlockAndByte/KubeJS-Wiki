---
title: "Create a vector"
topic_id: core.server.vector
kind: guide
folders:
  - server_scripts
examples:
  - core.server.vector.example1
---

Look for `vector` in the log.

Save this in `kubejs/server_scripts/vector.js`. Start the server.

## Syntax

`k.v3(x, y, z)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `x` | `1` | Component of the vector along this axis. |
| `y` | `2` | Component of the vector along this axis. |
| `z` | `3` | Component of the vector along this axis. |

Create a Minecraft vector from three coordinates. The example compares the component accessors of several vector types.

## Example

```javascript
// Create a vector.
ServerEvents.loaded(event => {
	// Use k as a short name for KMath.
	const k = KMath
	// Create a vector.
	const point = k.block(-1.2, 1.8, 3)
	// Create a vector.
	const vec = k.v3(1, 2, 3)
	// Create a vector.
	const q = k.quaternion(0, 0, 0, 1)
	console.info(
		'vector vectors ' +
			[
				point.x,
				point.y,
				vec.z(),
				// Create a vector.
				k.v3d(1, 2, 3).x(),
				// Create a vector.
				k.v3f(1, 2, 3).y(),
				// Create a vector.
				k.v4f(1, 2, 3, 4).w()
			].join('/')
	)
	console.info(
		'vector matrix ' + [k.m3f().m00(), k.m4f().m33(), q.w()].join('/')
	)
})
```

## What it does

The Minecraft vector from `KMath.v3(1, 2, 3)` returned three through `z()`. The double and float three-dimensional vectors and the four-dimensional float vector each retained the tested coordinate. The math helpers are available through the existing KMath binding. Constructing the Java helper twice produced separate objects.
