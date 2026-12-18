---
title: Choose a jukebox sound
topic_id: core.server.reg-song-sound
kind: guide
folders:
  - server_scripts
examples:
  - core.server.reg-song-sound.example
section: Server scripts
related:
  - core.server.guide-access-blocks
  - core.server.guide-access-items
  - core.server.guide-access-planks
  - core.server.guide-access-registry
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Register the content below during startup.
ServerEvents.registry('minecraft:jukebox_song', event => {
	// Register kubejs:song_sound with the settings below.
	event
		.create('kubejs:song_sound')
		.song('minecraft:music_disc.cat', 185)
		.description(Text.of('C418 - cat'))
		.comparatorOutput(2)
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the get result in value.
	const value = Registry.of('minecraft:jukebox_song').get('kubejs:song_sound')
	console.info('reg-song-sound ' + value.soundEvent().value().location())
})
```

## What it does

The song references the vanilla `minecraft:music_disc.cat` sound event. This registers a song without changing a disc.
