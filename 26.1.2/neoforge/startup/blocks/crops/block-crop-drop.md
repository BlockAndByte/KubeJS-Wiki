---
title: Choose a crop harvest
topic_id: core.startup.block-crop-drop
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-crop-drop.example
section: Startup scripts
related:
  - core.startup.block-crop-plant
  - core.startup.block-crop-age
  - core.startup.block-crop-static
  - core.startup.block-crop-no-seeds
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id, type).crop(item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_crop_drop'` | The registry name for the new entry. |
| `type` | `'crop'` | Selects the builder type. |
| `item` | `'minecraft:carrot'` | Item harvested from the crop. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_crop_drop with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:block_crop_drop', 'crop').crop('minecraft:carrot')
})
```

### Example with optional settings

Replace `event.create('kubejs:block_crop_drop', 'crop')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_crop_drop', 'crop').hardness(2).resistance(6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.

## What it does

The mature crop’s drops include a carrot and its own seeds.
