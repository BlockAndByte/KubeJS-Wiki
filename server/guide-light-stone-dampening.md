---
layout: wiki
title: "Read light dampening"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log. This reads the default block state without placing a block.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the default block state result in state.
	const state = Block.getBlock('minecraft:stone').defaultBlockState()
	console.info('Read light dampening = ' + state.getLightDampening())
})
```

## What it does

The stone state reports 15. This measures the block state, not the light level at a position. The last four rows are separate custom block examples. The script uses a vanilla block.

| Default state | Result |
| --- | --- |
| Stone | `15` |
| Glass | `0` |
| Glowstone | `15` |
| Air | `0` |
| Custom cutout | `0` |
| Custom translucent | `0` |
| Custom `opaque(false)` | `15` |
| Custom half-height box | `0` |
