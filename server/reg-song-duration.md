---
layout: wiki
title: "Set a jukebox song length"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.registry('minecraft:jukebox_song', event => {
  event.create('kubejs:song_duration')
    .song('minecraft:music_disc.cat', 185)
    .description(Text.of('C418 - cat'))
    .comparatorOutput(2)
})

ServerEvents.loaded(event => {
  const value = Registry.of('minecraft:jukebox_song').get('kubejs:song_duration')
  console.info('reg-song-duration ' + (value.lengthInSeconds() + ' / ' + value.lengthInTicks()))
})
```

## What it does

Registers a jukebox song with a duration of 185 seconds. The registered song reports 3,700 ticks. This registers a song without changing a disc.
