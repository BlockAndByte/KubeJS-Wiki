---
title: "Set a parrot imitation sound"
topic_id: core.server.parrot-sound
kind: guide
folders:
  - server_scripts
examples:
  - core.server.parrot-sound.example1
---

Save this in `kubejs/server_scripts/parrot-sound.js`. Restart Minecraft and open a world.

## Syntax

`event.setParrotImitation(type, sound)`

The surrounding `ServerEvents.generateData` callback runs at `'after_mods'`, after mods supply their data maps.

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `type` | `'minecraft:creeper'` | Mob the parrot imitates. |
| `sound` | `'minecraft:entity.cat.ambient'` | Sound event to use for that mob. |

## Example

```javascript
// Apply the data change after mods load their entries.
ServerEvents.generateData('after_mods', event => {
	// Use the cat meow sound when a parrot imitates a creeper.
	event.setParrotImitation('minecraft:creeper', 'minecraft:entity.cat.ambient')
})
```

## What it does

The parrot imitation map assigns the cat ambient sound to the creeper entry.
