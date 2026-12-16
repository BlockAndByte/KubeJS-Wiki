---
layout: wiki
title: "Check skylight propagation"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log. This reads the default block state without placing a block.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the default block state result in state.
	const state = Block.getBlock('minecraft:glass').defaultBlockState()
	console.info('Check skylight propagation = ' + state.propagatesSkylightDown())
})
```

## What it does

Glass allows skylight to propagate downward. See how this differs from the dampening value on custom blocks. The last four rows are separate custom block examples. The script uses a vanilla block.

| Default state | Result |
| --- | --- |
| Stone | `false` |
| Glass | `true` |
| Glowstone | `false` |
| Air | `true` |
| Custom cutout | `true` |
| Custom translucent | `true` |
| Custom `opaque(false)` | `true` |
| Custom half-height box | `true` |
