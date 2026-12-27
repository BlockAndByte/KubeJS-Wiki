---
title: Choose a crop age limit
topic_id: core.startup.block-crop-age
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-crop-age.example
section: Startup scripts
related:
  - core.startup.block-crop-plant
  - core.startup.block-crop-drop
  - core.startup.block-crop-static
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id, type).age(age)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_crop_age'` | The registry name for the new entry. |
| `type` | `'crop'` | Selects the builder type. |
| `age` | `5` | Highest growth stage to register for the crop. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_crop_age with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:block_crop_age', 'crop').age(5)
})
```

### Example with optional settings

Replace `event.create('kubejs:block_crop_age', 'crop')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_crop_age', 'crop').hardness(2).resistance(6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.

## What it does

The registered crop reports a maximum age of 5.
