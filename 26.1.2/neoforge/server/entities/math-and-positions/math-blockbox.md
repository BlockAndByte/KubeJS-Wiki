---
title: Bound a range of blocks
topic_id: core.server.math-blockbox
kind: guide
folders:
  - server_scripts
examples:
  - core.server.math-blockbox.example
section: Server scripts
related:
  - core.server.math-turn
  - core.server.math-angle
  - core.server.math-box
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`AABB.ofBlock(position)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `position` | `origin` | Block position in the level. |

`AABB.ofBlocks(start, end)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `start` | `origin` | Block at the first corner of the area. |
| `end` | `end` | Block at the opposite corner of the area. |

`AABB.ofBlock(position)` covers one block. `AABB.ofBlocks(start, end)` includes both corner blocks.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Supply the X, Y and Z coordinates in that order.
	const origin = KMath.block(0, 0, 0)
	// Supply the X, Y and Z coordinates in that order.
	const end = KMath.block(2, 3, 4)
	// Corner, second corner.
	console.info('math-blockbox ' + (AABB.ofBlock(origin) + ' ' + AABB.ofBlocks(origin, end)))
})
```

## What it does

The first box covers a single block. The second includes the entire end block, so the upper corner is `(3, 4, 5)`.
