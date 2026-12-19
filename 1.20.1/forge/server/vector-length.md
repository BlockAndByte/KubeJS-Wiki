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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/vector-length.js`

```javascript
// Measure a vector length.
ServerEvents.loaded(event => {
	// Measure a vector length.
	const v = new Vec3d(3, 4, 0)
	// Measure a vector length.
	const pos = new BlockPos(1, 2, 3).relative(Direction.east)
	// Measure a vector length.
	const ints = new Vec3i(7, 8, 9)
	// Measure a vector length.
	const a = new Vec3f(1, 0, 0)
	// Measure a vector length.
	const b = new Vec4f(1, 2, 3, 1)
	const turn = RotationAxis.ZP.deg(90)
	const q = new Quaternionf()
	const rotated = new Matrix3f().rotate(turn).transform(a)
	// Measure a vector length.
	const shifted = new Matrix4f().translation(2, 3, 4).transform(b)
	// Measure a vector length.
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

The built-in `new Vec3d(3, 4, 0).length()` returned 5. Use `new Vec3i(7, 8, 9)` for integer coordinates.
