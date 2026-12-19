---
title: "Rotate a vector around an axis"
topic_id: core.server.axis-rotation
kind: guide
folders:
  - server_scripts
examples:
  - core.server.axis-rotation.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/axis-rotation.js`

```javascript
// Rotate a vector around an axis.
ServerEvents.loaded(event => {
	// Rotate a vector around an axis.
	const v = new Vec3d(3, 4, 0)
	// Rotate a vector around an axis.
	const pos = new BlockPos(1, 2, 3).relative(Direction.east)
	// Rotate a vector around an axis.
	const ints = new Vec3i(7, 8, 9)
	// Rotate a vector around an axis.
	const a = new Vec3f(1, 0, 0)
	// Rotate a vector around an axis.
	const b = new Vec4f(1, 2, 3, 1)
	const turn = RotationAxis.ZP.deg(90)
	const q = new Quaternionf()
	const rotated = new Matrix3f().rotate(turn).transform(a)
	// Rotate a vector around an axis.
	const shifted = new Matrix4f().translation(2, 3, 4).transform(b)
	// Rotate a vector around an axis.
	const other = RotationAxis.ZP.rad(JavaMath.PI / 2).transform(new Vec3f(1, 0, 0))
	console.info(
		'CORE1201 position ' + [v.length(), pos.x, pos.y, pos.z, ints.z].join('/') + ' END'
	)
	console.info(
		'CORE1201 rotate ' +
			[
				JavaMath.round(rotated.x()),
				JavaMath.round(rotated.y()),
				JavaMath.round(other.y()),
				q.w()
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 translate ' +
			[shifted.x(), shifted.y(), shifted.z(), shifted.w()].join('/') +
			' END'
	)
})
```

## What it does

Both `RotationAxis.ZP.deg(90)` and `RotationAxis.ZP.rad(JavaMath.PI / 2)` rotated the positive X direction to positive Y after rounding. The degree check used a Matrix3f, and the radian check applied the quaternion directly.
