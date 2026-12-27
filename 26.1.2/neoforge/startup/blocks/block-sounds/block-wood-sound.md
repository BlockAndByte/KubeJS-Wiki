---
title: Use wood block sounds
topic_id: core.startup.block-wood-sound
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-wood-sound.example
section: Startup scripts
related:
  - core.startup.block-sand-sound
  - core.startup.block-stone-sound
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).woodSoundType()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_wood_sound'` | Registry name for the new entry. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_wood_sound with the settings below.
	event.create('kubejs:block_wood_sound').woodSoundType()
})
```

### Example with optional settings

Replace `event.create('kubejs:block_wood_sound')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_wood_sound').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

The registered block uses `minecraft:block.wood.break` for its break sound.
