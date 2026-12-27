---
title: "Register a jukebox song"
topic_id: core.server.register-song
kind: guide
folders:
  - server_scripts
examples:
  - core.server.register-song.example1
---

Save this in `kubejs/server_scripts/register-song.js`. Restart Minecraft and open a world.

## Syntax

`event.create(id).song(sound, seconds).description(text).comparatorOutput(strength)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'disc_trial'` | Registry name for the new entry. |
| `sound` | `'minecraft:music_disc.cat'` | Sound event to play. |
| `seconds` | `185` | Playback length in seconds. |
| `text` | `Text.of('Cat')` | Text to display. |
| `strength` | `2` | Signal strength reported by a comparator. |

## Example

```javascript
// Select the jukebox song registry and supply the registration callback.
ServerEvents.registry('jukebox_song', event => {
	// Register Cat for 185 seconds with a comparator output of 2.
	event.create('disc_trial')
		// Supply the sound ID and playback length in seconds.
		.song('minecraft:music_disc.cat', 185)
		.description(Text.of('Cat'))
		.comparatorOutput(2)
})
```

For bold gold text with italics turned off, replace `Text.of('Cat')` with `Text.of('Cat').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

Registers `kubejs:disc_trial` with the title Cat and comparator strength 2. Assigning a song to a playable item is a separate step. Minecraft may ask you to confirm experimental settings when opening the world.
