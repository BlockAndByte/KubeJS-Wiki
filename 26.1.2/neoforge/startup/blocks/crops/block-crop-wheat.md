---
title: Use wheat crop outlines
topic_id: core.startup.block-crop-wheat
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-crop-wheat.example
section: Startup scripts
related:
  - core.startup.block-crop-carrot
  - core.startup.block-crop-potato
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`.age(maxAge, callback)` sets the highest growth stage. Use `shapes.wheat()` to select the outline preset.

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`shapes.wheat()` age: stage, shape callback. event.create: ID, builder type.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_crop_wheat with the settings below.
	// age: stage, shape callback. event.create: ID, builder type.
	event.create('kubejs:block_crop_wheat', 'crop').age(7, shapes => shapes.wheat())
})
```

## What it does

The wheat outline starts at 2 of 16 units high and reaches 16 of 16 at the final age.
