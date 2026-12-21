---
title: "Select a block sound type"
topic_id: core.startup.sound-type
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.sound-type.example1
---

Save this in `kubejs/startup_scripts/sound-type.js`. Restart the server.

## Syntax

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.soundType('metal')`.

## Example

```javascript
// Choose the block registry and provide a callback.
StartupEvents.registry('block', event => {
	// Choose the metal sound type by name.
	event.create('sound0').soundType('metal')
	// Use wood sounds.
	event.create('sound1').woodSoundType()
	// Use stone sounds.
	event.create('sound2').stoneSoundType()
	// Use gravel sounds.
	event.create('sound3').gravelSoundType()
	// Use grass sounds.
	event.create('sound4').grassSoundType()
	// Use sand sounds.
	event.create('sound5').sandSoundType()
	// Use crop sounds.
	event.create('sound6').cropSoundType()
	// Use glass sounds.
	event.create('sound7').glassSoundType()
})
```

## What it does

The registered blocks reported the sound types for metal, wood, stone, gravel, grass, sand, crops and glass. This check compared the registered values without playing audio.

## Issues

> Calling `noSoundType()` logged `Invalid sound type!` during startup. This build passes the empty sound type to a setter that rejects it.
