---
title: "Define music timing"
topic_id: addon.musicjs.timing
kind: guide
addon_id: musicjs
section: Addons
folders:
  - client_scripts
examples:
  - addon.musicjs.timing.example1
---

Requires [MusicJS 1.0.0](https://www.curseforge.com/minecraft/mc-mods/musicjs/files/6700569).

`kubejs/client_scripts/musicjs_timing.js`

## Syntax

`Music.of(sound, minimumDelay, maximumDelay, replaceCurrent)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `sound` | `'minecraft:music.menu'` | Sound to play. |
| `minimumDelay` | `40` | Shortest delay before the music starts. |
| `maximumDelay` | `80` | Longest delay before the music starts. |
| `replaceCurrent` | `true` | Controls whether the new music replaces a track already playing. |

`Music.of(sound, minimumDelay, maximumDelay, replaceCurrent)` creates a music configuration. The delays are measured in ticks.

## Example

```javascript
// Define music timing when the player joins a world.
ClientEvents.loggedIn(event => {
	// Use the menu sound, minimum and maximum delays in ticks, and a replacement flag.
	const music = Music.of('minecraft:music.menu', 40, 80, true)
	console.info(music.minDelay)
})
```

## What it does

The music object stores minimum and maximum delays of 40 and 80 ticks. Its replacement flag is true. Building the object does not start playback.
