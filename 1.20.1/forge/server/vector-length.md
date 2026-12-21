---
title: "Measure a vector length"
topic_id: core.server.vector-length
kind: guide
folders:
  - server_scripts
examples:
  - core.server.vector-length.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/vector-length.js`

## Syntax

`new Vec3d(x, y, z).length()`

Measure the distance from the origin using the three vector components.

## Example

```javascript
// Measure a vector length.
ServerEvents.loaded(event => {
	// Set the components of the vector to measure.
	const v = new Vec3d(3, 4, 0)
	// Move one block east from (1, 2, 3).
	const pos = new BlockPos(1, 2, 3).relative(Direction.east)
	// Keep three integer coordinates.
	const ints = new Vec3i(7, 8, 9)
	// Start the rotation on the positive X axis.
	const a = new Vec3f(1, 0, 0)
	// Use a fourth component of one for a point.
	const b = new Vec4f(1, 2, 3, 1)
	// Define a quarter turn around positive Z.
	const turn = RotationAxis.ZP.deg(90)
	// Create an identity quaternion for comparison.
	const q = new Quaternionf()
	// Rotate the X direction using the matrix.
	const rotated = new Matrix3f().rotate(turn).transform(a)
	// Translate the point by 2, 3 and 4 along X, Y and Z.
	const shifted = new Matrix4f().translation(2, 3, 4).transform(b)
	// Repeat the rotation using radians.
	const other = RotationAxis.ZP.rad(JavaMath.PI / 2).transform(new Vec3f(1, 0, 0))
	console.info(
		'position ' + [v.length(), pos.x, pos.y, pos.z, ints.z].join('/')
	)
	console.info(
		'rotate ' +
			[
				JavaMath.round(rotated.x()),
				JavaMath.round(rotated.y()),
				JavaMath.round(other.y()),
				q.w()
			].join('/')
	)
	console.info(
		'translate ' +
			[shifted.x(), shifted.y(), shifted.z(), shifted.w()].join('/')
	)
})
```

## What it does

The built-in `new Vec3d(3, 4, 0).length()` returned 5. Use `new Vec3i(7, 8, 9)` for integer coordinates.
