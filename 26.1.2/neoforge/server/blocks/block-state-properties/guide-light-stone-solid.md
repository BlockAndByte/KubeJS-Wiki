---
title: Check the solid rendering flag
topic_id: core.server.guide-light-stone-solid
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-light-stone-solid.example
section: Server scripts
related:
  - core.server.block-state
  - core.server.guide-light-glass-skylight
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
	console.info('Check the solid rendering flag = ' + state.solidRender)
})
```

## What it does

The stone state reports `true` for solid rendering. This is the server’s flag, not a visual inspection. The last four rows are separate custom block examples. The script uses a vanilla block.

| Default state | Result |
| --- | --- |
| Stone | `true` |
| Glass | `false` |
| Glowstone | `true` |
| Air | `false` |
| Custom cutout | `false` |
| Custom translucent | `false` |
| Custom `opaque(false)` | `true` |
| Custom half-height box | `false` |
