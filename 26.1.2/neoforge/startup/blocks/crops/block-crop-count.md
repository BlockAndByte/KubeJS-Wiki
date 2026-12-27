---
title: Set the harvest count
topic_id: core.startup.block-crop-count
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-crop-count.example
section: Startup scripts
related:
  - core.startup.block-crop-soil
  - core.startup.block-crop-growth
  - core.startup.block-crop-item
  - core.startup.block-crop-beetroot
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id, type).crop(itemId, count).noSeeds()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_crop_count'` | The registry name for the new entry. |
| `type` | `'crop'` | Selects the builder type. |
| `itemId` | `'minecraft:potato'` | Item harvested from this crop. |
| `count` | `3` | Quantity of the crop produced. |

`.crop(itemId, count)` selects potatoes and sets the mature drop count to three. `.noSeeds()` excludes seeds from the drops.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_crop_count with the settings below.
	// crop: drop, chance. event.create: ID, builder type.
	event.create('kubejs:block_crop_count', 'crop').crop('minecraft:potato', 3).noSeeds()
})
```

### Example with optional settings

Replace `event.create('kubejs:block_crop_count', 'crop')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_crop_count', 'crop').hardness(2).resistance(6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.

## What it does

A mature crop dropped three potatoes without seeds.
