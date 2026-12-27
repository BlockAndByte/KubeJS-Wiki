---
title: Omit seeds from mature crop drops
topic_id: core.startup.block-crop-no-seeds
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-crop-no-seeds.example
section: Startup scripts
related:
  - core.startup.block-crop-drop
  - core.startup.block-crop-static
  - core.startup.block-crop-shape
  - core.startup.block-crop-soil
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id, type).crop(item).noSeeds()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_crop_no_seeds'` | The registry name for the new entry. |
| `type` | `'crop'` | Selects the builder type. |
| `item` | `'minecraft:carrot'` | Item harvested from the crop. |

Use `.noSeeds()` to suppress seed drops. See [noItem](block-crop-item.md) for the separate seed registration check.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_crop_no_seeds with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:block_crop_no_seeds', 'crop').crop('minecraft:carrot').noSeeds()
})
```

### Example with optional settings

Replace `event.create('kubejs:block_crop_no_seeds', 'crop')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_crop_no_seeds', 'crop').hardness(2).resistance(6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.

## What it does

A mature crop dropped one carrot and no seeds. The seed item remains registered.
