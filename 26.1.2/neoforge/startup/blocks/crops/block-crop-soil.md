---
title: Set a crop survival rule
topic_id: core.startup.block-crop-soil
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-crop-soil.example
section: Startup scripts
related:
  - core.startup.block-crop-no-seeds
  - core.startup.block-crop-shape
  - core.startup.block-crop-growth
  - core.startup.block-crop-count
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id, type).survive(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_crop_soil'` | The registry name for the new entry. |
| `type` | `'crop'` | Selects the builder type. |
| `callback` | `() => { … }` | Returns whether the crop can remain at this position. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_crop_soil with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:block_crop_soil', 'crop').survive(() => true)
})
```

### Example with optional settings

Replace `event.create('kubejs:block_crop_soil', 'crop')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_crop_soil', 'crop').hardness(2).resistance(6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.

## What it does

The callback accepted the test position where a default crop failed its survival check. This rule always returns `true`.
