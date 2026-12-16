---
layout: wiki
title: "Set a jukebox comparator signal"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Register the content below during startup.
ServerEvents.registry('minecraft:jukebox_song', event => {
	// Register kubejs:song_signal with the settings below.
	event
		.create('kubejs:song_signal')
		.song('minecraft:music_disc.cat', 185)
		.description(Text.of('C418 - cat'))
		.comparatorOutput(2)
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the get result in value.
	const value = Registry.of('minecraft:jukebox_song').get('kubejs:song_signal')
	console.info('reg-song-signal ' + value.comparatorOutput())
})
```

## What it does

The song reports a comparator output of 2. This registers a song without changing a disc.
