---
title: Define a normalized shape
topic_id: core.startup.block-box-units
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-box-units.example
section: Startup scripts
related:
  - core.startup.block-copy
  - core.startup.block-box
  - core.startup.block-drop
  - core.startup.block-solid
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`.box(minX, minY, minZ, maxX, maxY, maxZ, scaleFrom16)` takes the lower and upper corners first. Pass `false` at the end to supply block coordinates directly.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_box_units with the settings below.
	// Minimum X, minimum Y, minimum Z, maximum X, maximum Y, maximum Z, scale from 16 units.
	event.create('kubejs:block_box_units').box(0, 0, 0, 1, 0.5, 1, false)
})
```

## What it does

Passing `false` as the seventh argument makes a height of `0.5` produce a half-block outline.
