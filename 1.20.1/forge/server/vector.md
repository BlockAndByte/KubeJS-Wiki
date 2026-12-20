---
title: "Create a vector"
topic_id: core.server.vector
kind: guide
folders:
  - server_scripts
examples:
  - core.server.vector.example1
---

Look for `CORE1201 vector` in the log.

Save this in `kubejs/server_scripts/vector.js`. Start the server.

```javascript
// Create a vector.
ServerEvents.loaded(event => {
	const k = KMath
	// Create a vector.
	const point = k.block(-1.2, 1.8, 3)
	// Create a vector.
	const vec = k.v3(1, 2, 3)
	// Create a vector.
	const q = k.quaternion(0, 0, 0, 1)
	console.info(
		'CORE1201 vector vectors ' +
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
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 vector matrix ' + [k.m3f().m00(), k.m4f().m33(), q.w()].join('/') + ' END'
	)
})
```

## What it does

The Minecraft vector from `KMath.v3(1, 2, 3)` returned three through `z()`. The double and float three-dimensional vectors and the four-dimensional float vector each retained the tested coordinate. The math helpers are available through the existing KMath binding. Constructing the Java helper twice produced separate objects.
