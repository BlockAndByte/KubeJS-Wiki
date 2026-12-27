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
  - core.server.reg-song-signal
  - core.server.reg-song-description
  - core.server.reg-song-duration
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'minecraft:jukebox_song'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Runs when `ServerEvents.registry` fires. |

`event.create(id).song(soundId, seconds).description(text).comparatorOutput(strength)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:song_sound'` | Registry name for the new entry. |
| `soundId` | `'minecraft:music_disc.cat'` | Sound event played by the jukebox. |
| `seconds` | `185` | Length of time in seconds. |
| `text` | `Text.of('C418 - cat')` | Text to display. |
| `strength` | `2` | Signal strength reported by a comparator. |

`value.soundEvent().value().location()`

`song(soundId, seconds)` references an existing sound event and records a duration in seconds.

## Example

```javascript
// Target the minecraft:jukebox_song registry and use the callback to register entries.
ServerEvents.registry('minecraft:jukebox_song', event => {
	// Register kubejs:song_sound with the settings below.
	event
		.create('kubejs:song_sound')
		// Sound, length.
		.song('minecraft:music_disc.cat', 185)
		.description(Text.of('C418 - cat'))
		.comparatorOutput(2)
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Look up the registered jukebox song.
	const value = Registry.of('minecraft:jukebox_song').get('kubejs:song_sound')
	console.info('reg-song-sound ' + value.soundEvent().value().location())
})
```

For bold gold text with italics turned off, replace `Text.of('C418 - cat')` with `Text.of('C418 - cat').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

The song references the vanilla `minecraft:music_disc.cat` sound event. This registers a song without changing a disc.
