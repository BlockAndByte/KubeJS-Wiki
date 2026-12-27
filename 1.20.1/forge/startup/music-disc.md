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

`event.create(id, type).song(soundId, seconds).analogOutput(analogOutput)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'record'` | Registry name for the new entry. |
| `type` | `'music_disc'` | Selects the builder type. |
| `soundId` | `'minecraft:music_disc.cat'` | Sound event played by the jukebox. |
| `seconds` | `12` | Length of time in seconds. |
| `analogOutput` | `7` | Signal strength available to a comparator. |

`.song(soundId, seconds)` sets the sound and playing time. `.analogOutput(7)` sets the comparator strength.

## Example

```javascript
// Select the item registry and provide a callback.
StartupEvents.registry('item', event => {
	// Give the item ID and disc type, then the sound ID and duration in seconds.
	event.create('record','music_disc').song('minecraft:music_disc.cat',12).analogOutput(7)
})
```

### Example with optional settings

Replace `event.create('record','music_disc')` with the following expression. Keep the rest of the chain in place.

`event.create('record','music_disc').rarity('rare').fireResistant().glow(true)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant()` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.

## What it does

The item reported the Cat sound event, 240 ticks for the configured 12 seconds and an analog output of seven. This checks the stored settings only.
