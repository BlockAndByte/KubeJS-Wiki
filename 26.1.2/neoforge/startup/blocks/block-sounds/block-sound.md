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

### Example with optional settings

Replace `event.create('kubejs:block_sound')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_sound').hardness(2).resistance(6).lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

The registered block uses `minecraft:block.wood.break` for its break sound.

## Choose a sound group

Use a sound group when configuring a block. The last column shows the individual break sound reported by each linked example.

| Group | Builder method | Break sound |
| --- | --- | --- |
| [Wood](block-wood-sound.md) | `.woodSoundType()` | `minecraft:block.wood.break` |
| [Stone](block-stone-sound.md) | `.stoneSoundType()` | `minecraft:block.stone.break` |
| [Gravel](block-gravel-sound.md) | `.gravelSoundType()` | `minecraft:block.gravel.break` |
| [Grass](block-grass-sound.md) | `.grassSoundType()` | `minecraft:block.grass.break` |
| [Sand](block-sand-sound.md) | `.sandSoundType()` | `minecraft:block.sand.break` |
| [Crop](block-crop-sound.md) | `.cropSoundType()` | `minecraft:block.crop.break` |
| [Glass](block-glass-sound.md) | `.glassSoundType()` | `minecraft:block.glass.break` |
| [Silent](block-no-sound.md) | `.noSoundType()` | `minecraft:intentionally_empty` |

For a block already in the registry, [change its sound group](../block-modifications/block-modify-sound.md).
