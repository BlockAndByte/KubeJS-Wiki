---
title: Enable waterlogging
topic_id: core.startup.block-water
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-water.example
section: Startup scripts
related:
  - core.startup.block-suffocation
  - core.startup.block-conduction
  - core.startup.block-traits-thin
  - core.startup.block-traits-box
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).waterlogged()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_water'` | Registry name for the new entry. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_water with the settings below.
	event.create('kubejs:block_water').waterlogged()
})
```

## What it does

Adds the `waterlogged` property to the registered block state.
