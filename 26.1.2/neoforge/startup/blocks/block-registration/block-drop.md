---
title: Disable block drops
topic_id: core.startup.block-drop
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-drop.example
section: Startup scripts
related:
  - core.startup.block-box
  - core.startup.block-box-units
  - core.startup.block-solid
  - core.startup.block-suffocation
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.noDrops()`.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_drop with the settings below.
	event.create('kubejs:block_drop').noDrops()
})
```

## What it does

The registered block has no loot table.
