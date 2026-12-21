---
title: "Choose a music disc sound"
topic_id: core.startup.disc-sound-event
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.disc-sound-event.example1
---

Save this in `kubejs/startup_scripts/disc-sound-event.js`. Restart the server.

## Syntax

`.song(soundId, seconds)` sets the sound and duration on the saved builder. The lookup was checked separately.

## Example

```javascript
// Register the item at startup.
StartupEvents.registry('item',event=>{
	// Create a music disc and supply its sound ID and duration in seconds.
	global.disc=event.create('sample_record','music_disc').song('minecraft:music_disc.cat',185)
})
```

## What it does

The builder returned the Cat sound event on both lookups. This checks the registered sound ID.
