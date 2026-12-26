---
title: Round a position to a block
topic_id: core.server.math-block
kind: guide
folders:
  - server_scripts
examples:
  - core.server.math-block.example
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`KMath.block(x, y, z)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `x` | `1.9` | X coordinate. |
| `y` | `-2.1` | Y coordinate. |
| `z` | `3.5` | Z coordinate. |

`KMath.block(x, y, z)` converts three coordinates into a block position by rounding down.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Supply the X, Y and Z coordinates in that order.
	const pos = KMath.block(1.9, -2.1, 3.5)
	console.info('math-block ' + (pos.x + ' ' + pos.y + ' ' + pos.z))
})
```

## What it does

Floors each coordinate. In particular, `-2.1` becomes `-3`.
