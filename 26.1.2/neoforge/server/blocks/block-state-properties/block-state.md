---
title: Change a block state in memory
topic_id: core.server.block-state
kind: guide
folders:
  - server_scripts
examples:
  - core.server.block-state.example
section: Server scripts
related:
  - core.server.guide-light-glass-skylight
  - core.server.guide-light-stone-solid
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Block.toBlockStateString(id, properties)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:oak_log'` | Identifies the entry. |
| `properties` | `{ axis: 'x' }` | State properties to include in the block string. |

`Block.parseBlockState(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `text` | Block identifier and properties to parse. |

`Block.withProperties(state, changes)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `state` | `state` | Original block state used as the starting point. |
| `changes` | `{ axis: 'z' }` | Property values to replace on the original state. |

`Block.toBlockStateString(id, properties)` builds the text that `Block.parseBlockState(text)` reads. `Block.withProperties(state, changes)` returns a new state.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the to block state string result in text.
	// ID, properties.
	const text = Block.toBlockStateString('minecraft:oak_log', { axis: 'x' })
	// Store the parse block state result in state.
	const state = Block.parseBlockState(text)
	// Store the with properties result in other.
	// State, properties.
	const other = Block.withProperties(state, { axis: 'z' })
	console.info('block-state ' + (text + ' ' + state + ' ' + other))
})
```

## What it does

Builds and parses the X-axis oak log state. Applying `axis: 'z'` returns the Z-axis state while the first state still reports X.

This changes the state held in memory. To update a placed log and restore it, see [change the world state](world-states.md).
