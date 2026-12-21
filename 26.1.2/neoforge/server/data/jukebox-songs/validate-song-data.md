---
title: Check jukebox duration and comparator limits
topic_id: core.server.validate-song-data
kind: guide
folders:
  - server_scripts
examples:
  - core.server.validate-song-data.example
section: Server scripts
related:
  - core.server.reg-song-sound
  - core.server.reg-song-signal
  - core.server.reg-song-description
  - core.server.reg-song-duration
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click tuff with your main hand and check the server log.

## Syntax

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:tuff'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

## Example

```javascript
// Run the example when a player right-clicks tuff.
// Match minecraft:tuff, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:tuff', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Load the registry builder metadata.
	const Types = Java.loadClass('dev.latvian.mods.kubejs.registry.BuilderTypeRegistryHandler')
	// Load the vanilla registry keys.
	const Keys = Java.loadClass('net.minecraft.core.registries.Registries')
	// Use this level to resolve registry references.
	const ops = event.level.registryAccess().createSerializationContext(Java.loadClass('com.mojang.serialization.JsonOps').INSTANCE)
	// Load the JSON parser.
	const parser = Java.loadClass('com.google.gson.JsonParser')
	// Return one for accepted input and zero for rejected input.
	// Operations, value.
	const valid = (key, data) => Types.info(key).directCodec().parse(ops,parser.parseString(JSON.stringify(data))).success ? 1 : 0
	// Use the sound of the Cat disc for each check.
	// Key, entry data.
	const song = (s,c) => valid(Keys.JUKEBOX_SONG,{sound_event:'minecraft:music_disc.cat',description:'Cat',length_in_seconds:s,comparator_output:c})
	// Sound, length.
	console.info('RESULT regbounds.length ' + [-1,0,0.125,1].map(s => song(s,1)).join(''))
	// Sound, length.
	console.info('RESULT regbounds.signal ' + [-1,0,15,16].map(c => song(1,c)).join(''))
})
```

## What it does

Durations of -1 and 0 seconds failed. The decoder accepted 0.125 seconds and 1 second. Comparator outputs of 0 and 15 worked while -1 and 16 failed. No sound plays.
