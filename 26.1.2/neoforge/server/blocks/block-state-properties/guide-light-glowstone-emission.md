---
title: Read a block’s light emission
topic_id: core.server.guide-light-glowstone-emission
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-light-glowstone-emission.example
section: Server scripts
related:
  - core.server.world-state
  - core.server.block-facing
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log. This reads the default block state without placing a block.

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`Block.getBlock(value).defaultBlockState()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:glowstone'` | Block identifier to resolve before reading its properties. |

Runs when the server finishes loading.

`Block.getBlock('minecraft:glowstone')` Store the default block state result in state.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the default block state result in state.
	const state = Block.getBlock('minecraft:glowstone').defaultBlockState()
	console.info('Read a blocks light emission = ' + state.lightEmission)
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
