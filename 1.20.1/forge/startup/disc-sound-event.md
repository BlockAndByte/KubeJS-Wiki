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

`event.create(id, type).song(soundId, seconds)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'sample_record'` | Registry name for the new entry. |
| `type` | `'music_disc'` | Selects the builder type. |
| `soundId` | `'minecraft:music_disc.cat'` | Sound event played by the jukebox. |
| `seconds` | `185` | Length of time in seconds. |

`.song(soundId, seconds)` sets the sound and duration on the saved builder. The lookup was checked separately.

## Example

```javascript
// Register the item at startup.
StartupEvents.registry('item',event=>{
	// Create a music disc and supply its sound ID and duration in seconds.
	global.disc=event.create('sample_record','music_disc').song('minecraft:music_disc.cat',185)
})
```

### Example with optional settings

Replace `event.create('sample_record','music_disc')` with the following expression. Keep the rest of the chain in place.

`event.create('sample_record','music_disc').rarity('rare').fireResistant().glow(true)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant()` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.

## What it does

The builder returned the Cat sound event on both lookups. This checks the registered sound ID.
