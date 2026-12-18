---
title: Round a position to a block
topic_id: core.server.math-block
kind: guide
folders:
  - server_scripts
examples:
  - core.server.math-block.example
section: Server scripts
related:
  - core.server.math-direction-steps
  - core.server.math-direction-index
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the block result in pos.
	const pos = KMath.block(1.9, -2.1, 3.5)
	console.info('math-block ' + (pos.x + ' ' + pos.y + ' ' + pos.z))
})
```

## What it does

Floors each coordinate. In particular, `-2.1` becomes `-3`.
