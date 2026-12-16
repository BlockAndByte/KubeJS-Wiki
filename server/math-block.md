---
layout: wiki
title: "Round a position to a block"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the block result in pos.
	const pos = KMath.block(1.9, -2.1, 3.5)
	console.info('math-block ' + (pos.getX() + ' ' + pos.getY() + ' ' + pos.getZ()))
})
```

## What it does

Floors each coordinate. In particular, `-2.1` becomes `-3`.
