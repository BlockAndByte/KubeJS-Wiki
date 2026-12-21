---
title: Set a jukebox comparator signal
topic_id: core.server.reg-song-signal
kind: guide
folders:
  - server_scripts
examples:
  - core.server.reg-song-signal.example
section: Server scripts
related:
  - core.server.reg-song-description
  - core.server.reg-song-duration
  - core.server.reg-song-sound
  - core.server.validate-song-data
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`comparatorOutput(strength)` sets the comparator signal. The example uses strength 2.

`ServerEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'minecraft:jukebox_song'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Runs when `ServerEvents.registry` fires. |

`value.comparatorOutput()`

## Example

```javascript
// Target the minecraft:jukebox_song registry and use the callback to register entries.
ServerEvents.registry('minecraft:jukebox_song', event => {
	// Register kubejs:song_signal with the settings below.
	event
		.create('kubejs:song_signal')
		// Sound, length.
		.song('minecraft:music_disc.cat', 185)
		.description(Text.of('C418 - cat'))
		.comparatorOutput(2)
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Look up the registered jukebox song.
	const value = Registry.of('minecraft:jukebox_song').get('kubejs:song_signal')
	console.info('reg-song-signal ' + value.comparatorOutput())
})
```

## What it does

The song reports a comparator output of 2. This registers a song without changing a disc.
