---
title: Use beetroot crop outlines
topic_id: core.startup.block-crop-beetroot
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-crop-beetroot.example
section: Startup scripts
related:
  - core.startup.block-crop-count
  - core.startup.block-crop-item
  - core.startup.block-crop-carrot
  - core.startup.block-crop-potato
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id, type).age(maxAge, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_crop_beetroot'` | Registry name for the new entry. |
| `type` | `'crop'` | Selects the builder type. |
| `maxAge` | `3` | Highest growth stage to register for the crop. |
| `callback` | `shapes => { … }` | Defines the shape of the crop at each growth stage. |

`shapes.beetroot()`

`.age(maxAge, callback)` sets the highest growth stage. Use `shapes.beetroot()` to select the outline preset.

`shapes.beetroot()` age: stage, shape callback. event.create: ID, builder type.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_crop_beetroot with the settings below.
	// age: stage, shape callback. event.create: ID, builder type.
	event.create('kubejs:block_crop_beetroot', 'crop').age(3, shapes => shapes.beetroot())
})
```

### Example with optional settings

Replace `event.create('kubejs:block_crop_beetroot', 'crop')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_crop_beetroot', 'crop').hardness(2).resistance(6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.

## What it does

The beetroot outline starts at 2 of 16 units high and reaches 8 of 16 at the final age.
