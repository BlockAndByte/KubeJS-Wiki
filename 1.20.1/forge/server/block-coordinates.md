---
title: "Round coordinates to a block position"
topic_id: core.server.block-coordinates
kind: guide
folders:
  - server_scripts
examples:
  - core.server.block-coordinates.example1
---

Look for `CORE1201 block-coordinates` in the log.

Save this in `kubejs/server_scripts/block-coordinates.js`. Start the server.

```javascript
// Round coordinates to a block position.
ServerEvents.loaded(event => {
	const k = KMath
	// Round coordinates to a block position.
	const point = k.block(-1.2, 1.8, 3)
	// Round coordinates to a block position.
	const vec = k.v3(1, 2, 3)
	console.info(
		'CORE1201 block-coordinates vectors ' +
			[
				point.x,
				point.y,
				vec.z(),
				// Round coordinates to a block position.
				k.v3d(1, 2, 3).x(),
				// Round coordinates to a block position.
				k.v3f(1, 2, 3).y(),
				// Round coordinates to a block position.
				k.v4f(1, 2, 3, 4).w()
			].join('/') +
			' END'
	)
})
```

## What it does

Calling `KMath.block(-1.2, 1.8, 3)` returned X minus two and Y one. Flooring minus 1.2 gave minus two and taking its ceiling gave minus one.
