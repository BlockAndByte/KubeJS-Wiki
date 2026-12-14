---
layout: wiki
title: "Choose a jukebox sound"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.registry('minecraft:jukebox_song', event => {
  event.create('kubejs:song_sound')
    .song('minecraft:music_disc.cat', 185)
    .description(Text.of('C418 - cat'))
    .comparatorOutput(2)
})

ServerEvents.loaded(event => {
  const value = Registry.of('minecraft:jukebox_song').get('kubejs:song_sound')
  console.info('reg-song-sound ' + (value.soundEvent().value().location()))
})
```

## What it does

The song references the vanilla `minecraft:music_disc.cat` sound event. This registers a song without changing a disc.
