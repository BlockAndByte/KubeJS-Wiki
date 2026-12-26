---
title: Choose a map color from block state
topic_id: core.startup.block-dynamic-map
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-dynamic-map.example
section: Startup scripts
related:
  - core.startup.block-traits-translucent
  - core.startup.block-instrument
  - core.startup.block-traits-join
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).dynamicMapColor(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_dynamic_map'` | Registry name for the new entry. |
| `callback` | `state => { … }` | Chooses the block’s map colour at the current position. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_dynamic_map with the settings below.
	event.create('kubejs:block_dynamic_map').dynamicMapColor(state => 'grass')
})
```

## What it does

The function receives the state and always returns the grass color. The registered default state reports `8368696`.
