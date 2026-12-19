---
title: "Move a block position east"
topic_id: core.server.relative-position
kind: guide
folders:
  - server_scripts
examples:
  - core.server.relative-position.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/relative-position.js`

```javascript
// Move a block position east.
ServerEvents.loaded(event => {
	// Move a block position east.
	const v = new Vec3d(3, 4, 0)
	// Move a block position east.
	const pos = new BlockPos(1, 2, 3).relative(Direction.east)
	// Move a block position east.
	const ints = new Vec3i(7, 8, 9)
	// Move a block position east.
	const a = new Vec3f(1, 0, 0)
	// Move a block position east.
	const b = new Vec4f(1, 2, 3, 1)
	const turn = RotationAxis.ZP.deg(90)
	const q = new Quaternionf()
	const rotated = new Matrix3f().rotate(turn).transform(a)
	// Move a block position east.
	const shifted = new Matrix4f().translation(2, 3, 4).transform(b)
	// Move a block position east.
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

`new BlockPos(1, 2, 3).relative(Direction.east)` returned (2, 2, 3).
