---
title: Set a jukebox song length
topic_id: core.server.reg-song-duration
kind: guide
folders:
  - server_scripts
examples:
  - core.server.reg-song-duration.example
section: Server scripts
related:
  - core.server.reg-song-signal
  - core.server.reg-song-description
  - core.server.reg-song-sound
  - core.server.validate-song-data
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`song(soundId, seconds)` takes a sound event ID and a duration in seconds. Compare the registered length in seconds and ticks.

`ServerEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'minecraft:jukebox_song'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Runs when `ServerEvents.registry` fires. |

`value.lengthInSeconds()`

## Example

```javascript
// Target the minecraft:jukebox_song registry and use the callback to register entries.
ServerEvents.registry('minecraft:jukebox_song', event => {
	// Register kubejs:song_duration with the settings below.
	event
		.create('kubejs:song_duration')
		// Sound, length.
		.song('minecraft:music_disc.cat', 185)
		.description(Text.of('C418 - cat'))
		.comparatorOutput(2)
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Look up the registered jukebox song.
	const value = Registry.of('minecraft:jukebox_song').get('kubejs:song_duration')
	console.info('reg-song-duration ' + (value.lengthInSeconds() + ' / ' + value.lengthInTicks()))
})
```

## What it does

Registers a jukebox song with a duration of 185 seconds. The registered song reports 3,700 ticks. This registers a song without changing a disc.
