---
title: Read light dampening
topic_id: core.server.guide-light-stone-dampening
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-light-stone-dampening.example
section: Server scripts
related:
  - core.server.world-state
  - core.server.block-facing
  - core.server.world-states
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
| `value` | `'minecraft:stone'` | Block identifier to resolve before reading its properties. |

Runs when the server finishes loading.

`Block.getBlock('minecraft:stone')` Store the default block state result in state.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the default block state result in state.
	const state = Block.getBlock('minecraft:stone').defaultBlockState()
	console.info('Read light dampening = ' + state.lightDampening)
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
