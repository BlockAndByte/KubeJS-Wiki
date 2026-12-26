---
title: "Configure biome ambience and features"
topic_id: addon.worldjs.configure-biome-ambience-and-features
kind: guide
addon_id: worldjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.worldjs.configure-biome-ambience-and-features.example1
---

Requires [WorldJS 1.1.1](overview.md).

Save this in `kubejs/server_scripts/worldjs_configure-biome-ambience-and-features.js`. Restart Minecraft.

## Syntax

`event.create(id).ambientSound(sound).moodSound(sound, delay, extent, offset).additionsSound(sound, chance).music(sound, minimumDelay, maximumDelay, replace).particle(type, probability).carving(step, carvers).features(step, features)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:quiet_grove'` | Registry name for the new entry. |
| `ambientSound.sound` | `'minecraft:ambient.cave'` | Sound to play. |
| `moodSound.sound` | `'minecraft:ambient.cave'` | Sound to play. |
| `delay` | `500` | Delay setting in ticks for the ambient mood sound. |
| `extent` | `7` | Extent of the area sampled for the ambient sound. |
| `offset` | `1.5` | Additional offset for the ambient sound. |
| `additionsSound.sound` | `'minecraft:block.grass.step'` | Sound to play. |
| `chance` | `0.125` | Chance of playing the additional biome sound. |
| `music.sound` | `'minecraft:music.overworld.forest'` | Sound to play. |
| `minimumDelay` | `200` | Shortest delay before the music can start. |
| `maximumDelay` | `400` | Longest delay before the music can start. |
| `replace` | `false` | Controls whether to interrupt the music already playing. |
| `type` | `'minecraft:happy_villager'` | Particle emitted by the biome. |
| `probability` | `0.25` | Chance of generating the ambient particle. |
| `carving.step` | `'air'` | Generation stage in which carving takes place. |
| `carvers` | `['minecraft:cave']` | Carvers to run during this stage. |
| `features.step` | `'vegetal_decoration'` | Generation step where the features are placed. |
| `features` | `['minecraft:trees_plains']` | Features to place during the specified step. |

`ambientSound(sound)` selects the ambient loop. `moodSound(sound, delay, extent, offset)` configures mood sounds. `particle(type, probability)` sets ambient particles.

## Example

```javascript
// Register the environmental settings for a grove.
ServerEvents.registry('worldgen/biome', event => {
	// Set the ambient sound of the new biome.
	event.create('kubejs:quiet_grove')
		.ambientSound('minecraft:ambient.cave')
		// Supply the mood sound, delay in ticks, search extent and offset.
		.moodSound('minecraft:ambient.cave', 500, 7, 1.5)
		// Supply the additional sound and its chance per tick.
		.additionsSound('minecraft:block.grass.step', 0.125)
		// Supply the track, minimum and maximum delays in ticks and whether to replace current music.
		.music('minecraft:music.overworld.forest', 200, 400, false)
		// Supply the particle type and probability.
		.particle('minecraft:happy_villager', 0.25)
		// Choose the carving step and the cave carver.
		.carving('air', ['minecraft:cave'])
		// Choose the decoration step and the placed tree feature.
		.features('vegetal_decoration', ['minecraft:trees_plains'])
})
```

## What it does

The registered biome contained the configured sounds, delays, particles, cave carver and plains trees. This checks the saved settings. It does not place the biome in a dimension.
