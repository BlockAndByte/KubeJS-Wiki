---
title: "Create a box centered on the origin"
topic_id: core.server.box-size
kind: guide
folders:
  - server_scripts
examples:
  - core.server.box-size.example1
---

Save this in `kubejs/server_scripts/box-size.js`. Restart Minecraft and open a world.

## Syntax

`AABB.ofSize(width, height, depth)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `width` | `4` | Extent along X. |
| `height` | `6` | Extent along Y. |
| `depth` | `8` | Extent along Z. |

## Example

```javascript
// Create a box centered on the origin.
ServerEvents.loaded(event => {
	// The box is 4 blocks wide, 6 high and 8 deep. Read its minimum X coordinate.
	console.info('box-size ' + AABB.ofSize(4, 6, 8).minX)
})
```

## What it does

A width of four centered at X = 0 puts the left edge two blocks west of the origin. On server startup the log shows `box-size -2`.
