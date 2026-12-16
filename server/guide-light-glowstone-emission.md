---
layout: wiki
title: "Read a block’s light emission"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log. This reads the default block state without placing a block.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the default block state result in state.
	const state = Block.getBlock('minecraft:glowstone').defaultBlockState()
	console.info('Read a blocks light emission = ' + state.getLightEmission())
})
```

## What it does

Glowstone emits light at level 15. Stone, glass and air emit none. The last four rows are separate custom block examples. The script uses a vanilla block.

| Default state | Result |
| --- | --- |
| Stone | `0` |
| Glass | `0` |
| Glowstone | `15` |
| Air | `0` |
| Custom cutout | `0` |
| Custom translucent | `0` |
| Custom `opaque(false)` | `0` |
| Custom half-height box | `0` |
