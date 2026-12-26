---
title: "Read the point hit by a ray"
topic_id: core.server.ray-hit-vector
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ray-hit-vector.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

`kubejs/server_scripts/ray-hit-vector.js`

Use a disposable world. The example spawns a zombie and replaces blocks in its path near (0, 81, 4).

## Syntax

`viewer.rayTrace(distance, includeFluids)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `distance` | `1` | Maximum distance to trace in blocks. |
| `includeFluids` | `false` | Controls whether the trace can stop on a fluid. |

`viewer.rayTrace(distance, false)` traces without fluids. Check for a hit before reading the contact coordinates.

## Example

```javascript
// Read the point hit by a ray.
ServerEvents.loaded(event => {
	// Select the Overworld.
	const l = event.server.overworld()
	// Set up the observer.
	const viewer = l.createEntity('minecraft:zombie')
	// Read the point hit by a ray.
	viewer.setPositionAndRotation(0.5, 80, 0.5, 0, 0)
	viewer.spawn()
	viewer.xo = 0.5
	viewer.yo = 80
	viewer.zo = 0.5
	// Read the point hit by a ray.
	l.getBlock(0, 81, 4).set('minecraft:stone')
	// Read the point hit by a ray.
	const miss = viewer.rayTrace(1, false)
	// Read the point hit by a ray.
	const block = viewer.rayTrace(6, false)
	// Prepare the entity in front of the block.
	const target = l.createEntity('minecraft:zombie')
	// Read the point hit by a ray.
	target.setPositionAndRotation(0.5, 80, 2.5, 0, 0)
	target.spawn()
	// Read the point hit by a ray.
	const entity = viewer.rayTrace(6, false)
	console.info(
		'absent ' +
			[
				miss.hit == null,
				miss.block == null,
				miss.entity == null,
				miss.facing == null
			].join('/')
	)
	console.info(
		'surface ' +
			[
				block.hit.z(),
				block.hit.x() === block.hitX,
				block.hit.y() === block.hitY,
				block.facing.toString(),
				block.entity == null
			].join('/')
	)
	console.info(
		'mob ' +
			[
				entity.hit != null,
				entity.hit.z() === entity.hitZ,
				entity.hit.z() < block.hit.z(),
				entity.entity === target,
				entity.block == null,
				entity.facing == null
			].join('/')
	)
})
```

## What it does

On a block hit, `result.hit.x()`, `y()` and `z()` exposed the contact vector. The ray entered the stone block on its north face at z = 4. A closer entity supplied a hit vector with no block or facing. A miss returned null for the vector, block, entity and facing. A block hit at `2.25, 81, -2.75` retained all three coordinates. These values describe the hit point, including the fractional part.
