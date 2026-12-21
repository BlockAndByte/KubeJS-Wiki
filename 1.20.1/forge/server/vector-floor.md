---
title: "Find the block containing a point"
topic_id: core.server.vector-floor
kind: guide
folders:
  - server_scripts
examples:
  - core.server.vector-floor.example1
---

Look for `vector-floor` in the log.

Save this in `kubejs/server_scripts/vector-floor.js`. Start the server.

## Syntax

`H.blockPosOf(vector)` floors each component. Negative coordinates round toward negative infinity.

## Example

```javascript
// Find the block containing a point.
ServerEvents.loaded(event => {
	// Load vector conversions.
	const H = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')
	// Prepare a block position.
	const box = H.blockPosOf([-2, 4, 6])
	// Convert its center to a vector.
	const center = H.vec3Of(box)
	// Convert fractional coordinates back to a block.
	const point = H.blockPosOf(H.vec3Of([-1.25, 3.75, 9.25]))
	console.info(
		'vector-floor position ' +
			[center.x(), center.y(), center.z(), point.x, point.y, point.z].join('/')
	)
})
```

## What it does

Load `const Helpers = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')` in a server script. `Helpers.blockPosOf(Helpers.vec3Of([-1.25, 3.75, 9.25]))` returned (-2, 3, 9). Negative coordinates round down too.
