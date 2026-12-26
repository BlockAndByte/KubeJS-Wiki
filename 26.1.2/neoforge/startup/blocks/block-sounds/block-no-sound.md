---
title: Use no block sounds
topic_id: core.startup.block-no-sound
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-no-sound.example
section: Startup scripts
related:
  - core.startup.block-grass-sound
  - core.startup.block-gravel-sound
  - core.startup.block-sand-sound
  - core.startup.block-stone-sound
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).noSoundType()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_no_sound'` | Registry name for the new entry. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_no_sound with the settings below.
	event.create('kubejs:block_no_sound').noSoundType()
})
```

## What it does

The registered block uses `minecraft:intentionally_empty` for its break sound.
