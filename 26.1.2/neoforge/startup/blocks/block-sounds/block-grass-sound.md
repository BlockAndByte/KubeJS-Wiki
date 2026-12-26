---
title: Use grass block sounds
topic_id: core.startup.block-grass-sound
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-grass-sound.example
section: Startup scripts
related:
  - core.startup.block-crop-sound
  - core.startup.block-glass-sound
  - core.startup.block-gravel-sound
  - core.startup.block-no-sound
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).grassSoundType()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_grass_sound'` | Registry name for the new entry. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_grass_sound with the settings below.
	event.create('kubejs:block_grass_sound').grassSoundType()
})
```

## What it does

The registered block uses `minecraft:block.grass.break` for its break sound.
