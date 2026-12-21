---
title: Disable redstone conduction
topic_id: core.startup.block-conduction
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-conduction.example
section: Startup scripts
related:
  - core.startup.block-solid
  - core.startup.block-suffocation
  - core.startup.block-water
  - core.startup.block-traits-thin
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.redstoneConductor(false)`.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_conduction with the settings below.
	event.create('kubejs:block_conduction').redstoneConductor(false)
})
```

## What it does

The default state returns `false` for redstone conduction.
