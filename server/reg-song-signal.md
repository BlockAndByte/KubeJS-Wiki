---
layout: wiki
title: "Set a jukebox comparator signal"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.registry('minecraft:jukebox_song', event => {
  event.create('kubejs:song_signal')
    .song('minecraft:music_disc.cat', 185)
    .description(Text.of('C418 - cat'))
    .comparatorOutput(2)
})

ServerEvents.loaded(event => {
  const value = Registry.of('minecraft:jukebox_song').get('kubejs:song_signal')
  console.info('reg-song-signal ' + (value.comparatorOutput()))
})
```

## What it does

The song reports a comparator output of 2. This registers a song without changing a disc.
