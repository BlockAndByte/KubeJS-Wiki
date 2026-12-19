---
title: "Find the center of a block"
topic_id: core.server.vector-center
kind: guide
folders:
  - server_scripts
examples:
  - core.server.vector-center.example1
---

Look for `CORE1201 vector-center` in the log.

Save this in `kubejs/server_scripts/vector-center.js`. Start the server.

```javascript
// Find the center of a block.
ServerEvents.loaded(event => {
	const H = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')
	const box = H.blockPosOf([-2, 4, 6])
	const center = H.vec3Of(box)
	const point = H.blockPosOf(H.vec3Of([-1.25, 3.75, 9.25]))
	console.info(
		'CORE1201 vector-center position ' +
			[center.x(), center.y(), center.z(), point.x, point.y, point.z].join('/') +
			' END'
	)
})
```

## What it does

Load `const Helpers = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')` in a server script. `Helpers.vec3Of(Helpers.blockPosOf([-2, 4, 6]))` returned the center at (-1.5, 4.5, 6.5). Read the coordinates with `x()`, `y()` and `z()`.
