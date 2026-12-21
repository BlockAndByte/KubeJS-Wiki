---
title: "Set the duration of a music disc"
topic_id: core.startup.music-disc
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.music-disc.example1
---

Save this in `kubejs/startup_scripts/music-disc.js`. Restart the server.

## Syntax

`.song(soundId, seconds)` sets the sound and playing time. `.analogOutput(7)` sets the comparator strength.

## Example

```javascript
// Select the item registry and provide a callback.
StartupEvents.registry('item', event => {
	// Give the item ID and disc type, then the sound ID and duration in seconds.
	event.create('record','music_disc').song('minecraft:music_disc.cat',12).analogOutput(7)
})
```

## What it does

The item reported the Cat sound event, 240 ticks for the configured 12 seconds and an analog output of seven. This checks the stored settings only.
