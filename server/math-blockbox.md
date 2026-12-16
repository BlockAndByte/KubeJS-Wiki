---
layout: wiki
title: "Bound a range of blocks"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the block result in origin.
	const origin = KMath.block(0, 0, 0)
	// Store the block result in end.
	const end = KMath.block(2, 3, 4)
	console.info('math-blockbox ' + (AABB.ofBlock(origin) + ' ' + AABB.ofBlocks(origin, end)))
})
```

## What it does

The first box covers a single block. The second includes the entire end block, so the upper corner is `(3, 4, 5)`.
