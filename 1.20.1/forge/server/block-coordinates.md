---
title: "Round coordinates to a block position"
topic_id: core.server.block-coordinates
kind: guide
folders:
  - server_scripts
examples:
  - core.server.block-coordinates.example1
---

Look for `block-coordinates` in the log.

Save this in `kubejs/server_scripts/block-coordinates.js`. Start the server.

## Syntax

`k.block(x, y, z)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `x` | `-1.2` | X coordinate. |
| `y` | `1.8` | Y coordinate. |
| `z` | `3` | Z coordinate. |

Round each coordinate down to the block containing the point. This matters for negative values.

## Example

```javascript
// Round coordinates to a block position.
ServerEvents.loaded(event => {
	// Use k as a short name for KMath.
	const k = KMath
	// Round coordinates to a block position.
	const point = k.block(-1.2, 1.8, 3)
	// Round coordinates to a block position.
	const vec = k.v3(1, 2, 3)
	console.info(
		'block-coordinates vectors ' +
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
			].join('/')
	)
})
```

## What it does

The block containing `(-1.2, 1.8, 3)` has X coordinate `-2` and Y coordinate `1`.
