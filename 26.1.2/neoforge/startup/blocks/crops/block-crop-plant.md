---
title: Allow farmers to plant seeds
topic_id: core.startup.block-crop-plant
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-crop-plant.example
section: Startup scripts
related:
  - core.startup.block-crop-age
  - core.startup.block-crop-drop
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id, type).farmersCanPlant()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_crop_plant'` | The registry name for the new entry. |
| `type` | `'crop'` | Selects the builder type. |

`.farmersCanPlant()` adds the seed to the villager planting tag. The check reads the tag without observing a farmer planting.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_crop_plant with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:block_crop_plant', 'crop').farmersCanPlant()
})
```

### Example with optional settings

Replace `event.create('kubejs:block_crop_plant', 'crop')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_crop_plant', 'crop').hardness(2).resistance(6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.

## What it does

The generated seed item belongs to `minecraft:villager_plantable_seeds`.
