---
layout: wiki
title: "Set a jukebox song description"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Register the content below during startup.
ServerEvents.registry('minecraft:jukebox_song', event => {
	// Register kubejs:song_description with the settings below.
	event
		.create('kubejs:song_description')
		.song('minecraft:music_disc.cat', 185)
		.description(Text.of('C418 - cat'))
		.comparatorOutput(2)
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the get result in value.
	const value = Registry.of('minecraft:jukebox_song').get('kubejs:song_description')
	console.info('reg-song-description ' + value.description().getString())
})
```

## What it does

The song’s description reads `C418 - cat`. This registers a song without changing a disc.
