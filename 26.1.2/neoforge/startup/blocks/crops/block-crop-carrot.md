---
title: Use carrot crop outlines
topic_id: core.startup.block-crop-carrot
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-crop-carrot.example
section: Startup scripts
related:
  - core.startup.block-crop-item
  - core.startup.block-crop-beetroot
  - core.startup.block-crop-potato
  - core.startup.block-crop-wheat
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
| `id` | `'kubejs:block_crop_carrot'` | Registry name for the new entry. |
| `type` | `'crop'` | Selects the builder type. |
| `maxAge` | `7` | Highest growth stage to register for the crop. |
| `callback` | `shapes => { … }` | Defines the shape of the crop at each growth stage. |

`shapes.carrot()`

`.age(maxAge, callback)` sets the highest growth stage. Use `shapes.carrot()` to select the outline preset.

`shapes.carrot()` age: stage, shape callback. event.create: ID, builder type.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_crop_carrot with the settings below.
	// age: stage, shape callback. event.create: ID, builder type.
	event.create('kubejs:block_crop_carrot', 'crop').age(7, shapes => shapes.carrot())
})
```

### Example with optional settings

Replace `event.create('kubejs:block_crop_carrot', 'crop')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_crop_carrot', 'crop').hardness(2).resistance(6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.

## What it does

The carrot outline starts at 2 of 16 units high and reaches 9 of 16 at the final age.
