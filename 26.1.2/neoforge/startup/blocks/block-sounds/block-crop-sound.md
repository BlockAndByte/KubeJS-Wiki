---
title: Use crop block sounds
topic_id: core.startup.block-crop-sound
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-crop-sound.example
section: Startup scripts
related:
  - core.startup.block-glass-sound
  - core.startup.block-grass-sound
  - core.startup.block-sound
  - core.startup.block-gravel-sound
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).cropSoundType()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_crop_sound'` | Registry name for the new entry. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_crop_sound with the settings below.
	event.create('kubejs:block_crop_sound').cropSoundType()
})
```

## What it does

The registered block uses `minecraft:block.crop.break` for its break sound.
