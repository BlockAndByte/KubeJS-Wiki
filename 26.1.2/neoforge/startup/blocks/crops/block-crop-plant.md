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

`.farmersCanPlant()` adds the seed to the villager planting tag. The check reads the tag without observing a farmer planting.

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_crop_plant'` | The registry name for the new entry. |
| `type` | `'crop'` | Selects the builder type. |

Builder calls in order — `.farmersCanPlant()`.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_crop_plant with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:block_crop_plant', 'crop').farmersCanPlant()
})
```

## What it does

The generated seed item belongs to `minecraft:villager_plantable_seeds`.
