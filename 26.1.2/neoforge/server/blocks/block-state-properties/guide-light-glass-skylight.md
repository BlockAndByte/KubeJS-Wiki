---
title: Check skylight propagation
topic_id: core.server.guide-light-glass-skylight
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-light-glass-skylight.example
section: Server scripts
related:
  - core.server.block-state
  - core.server.guide-light-stone-solid
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log. This reads the default block state without placing a block.

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`state.propagatesSkylightDown()`

Runs when the server finishes loading.

## Example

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
