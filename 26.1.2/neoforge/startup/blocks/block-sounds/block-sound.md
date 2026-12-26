---
title: Set a sound type by name
topic_id: core.startup.block-sound
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-sound.example
section: Startup scripts
related:
  - core.startup.block-crop-sound
  - core.startup.block-glass-sound
  - core.startup.block-grass-sound
  - core.startup.block-gravel-sound
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).soundType(soundType)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_sound'` | Registry name for the new entry. |
| `soundType` | `'wood'` | Sound set used for block interactions. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_sound with the settings below.
	event.create('kubejs:block_sound').soundType('wood')
})
```

## What it does

The registered block uses `minecraft:block.wood.break` for its break sound.
