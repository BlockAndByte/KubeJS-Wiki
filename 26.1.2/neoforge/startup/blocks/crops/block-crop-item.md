---
title: Skip the crop seed item
topic_id: core.startup.block-crop-item
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-crop-item.example
section: Startup scripts
related:
  - core.startup.block-crop-growth
  - core.startup.block-crop-count
  - core.startup.block-crop-beetroot
  - core.startup.block-crop-carrot
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id, type).noItem()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_crop_item'` | The registry name for the new entry. |
| `type` | `'crop'` | Selects the builder type. |

`.noItem()` affects seed item registration. See [noSeeds](block-crop-no-seeds.md) to keep the seed item but suppress its drops.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_crop_item with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:block_crop_item', 'crop').noItem()
})
```

### Example with optional settings

Replace `event.create('kubejs:block_crop_item', 'crop')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_crop_item', 'crop').hardness(2).resistance(6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.

## What it does

No item was registered under the crop ID with the `_seeds` suffix.
