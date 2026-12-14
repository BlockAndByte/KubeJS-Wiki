---
layout: wiki
title: "Set a jukebox song description"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.registry('minecraft:jukebox_song', event => {
  event.create('kubejs:song_description')
    .song('minecraft:music_disc.cat', 185)
    .description(Text.of('C418 - cat'))
    .comparatorOutput(2)
})

ServerEvents.loaded(event => {
  const value = Registry.of('minecraft:jukebox_song').get('kubejs:song_description')
  console.info('reg-song-description ' + (value.description().getString()))
})
```

## What it does

The song’s description reads `C418 - cat`. This registers a song without changing a disc.
