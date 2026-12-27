---
title: Set a jukebox song description
topic_id: core.server.reg-song-description
kind: guide
folders:
  - server_scripts
examples:
  - core.server.reg-song-description.example
section: Server scripts
related:
  - core.server.reg-song-signal
  - core.server.reg-song-duration
  - core.server.reg-song-sound
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'minecraft:jukebox_song'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Runs when `ServerEvents.registry` fires. |

`event.create(id).song(sound, duration).description(text).comparatorOutput(strength)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:song_description'` | Registry name for the new entry. |
| `sound` | `'minecraft:music_disc.cat'` | Sound to play. |
| `duration` | `185` | Length of the sound in seconds. |
| `text` | `Text.of('C418 - cat')` | Text to display. |
| `strength` | `2` | Signal strength reported by a comparator. |

`value.description()`

`description(text)` sets the song description independently of its sound.

## Example

```javascript
// Target the minecraft:jukebox_song registry and use the callback to register entries.
ServerEvents.registry('minecraft:jukebox_song', event => {
	// Register kubejs:song_description with the settings below.
	event
		.create('kubejs:song_description')
		// Sound, length.
		.song('minecraft:music_disc.cat', 185)
		.description(Text.of('C418 - cat'))
		.comparatorOutput(2)
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Look up the registered jukebox song.
	const value = Registry.of('minecraft:jukebox_song').get('kubejs:song_description')
	console.info('reg-song-description ' + value.description().string)
})
```

For bold gold text with italics turned off, replace `Text.of('C418 - cat')` with `Text.of('C418 - cat').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

The song’s description reads `C418 - cat`. This registers a song without changing a disc.
