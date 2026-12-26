---
title: Use sand block sounds
topic_id: core.startup.block-sand-sound
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-sand-sound.example
section: Startup scripts
related:
  - core.startup.block-stone-sound
  - core.startup.block-wood-sound
  - core.startup.block-no-sound
  - core.startup.block-gravel-sound
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).sandSoundType()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_sand_sound'` | Registry name for the new entry. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_sand_sound with the settings below.
	event.create('kubejs:block_sand_sound').sandSoundType()
})
```

## What it does

The registered block uses `minecraft:block.sand.break` for its break sound.
