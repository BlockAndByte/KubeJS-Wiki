---
title: "Set a monster room mob weight"
topic_id: core.server.dungeon-weight
kind: guide
folders:
  - server_scripts
examples:
  - core.server.dungeon-weight.example1
---

Save this in `kubejs/server_scripts/dungeon-weight.js`. Restart Minecraft and open a world.

## Syntax

`event.setMonsterRoomMobs(entityType, weight)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entityType` | `'minecraft:creeper'` | Entity types available to monster room spawners. |
| `weight` | `15` | Relative weight when choosing among entries. |

The surrounding `ServerEvents.generateData` callback runs at `'after_mods'`, after mods supply their data maps.

## Example

```javascript
// Apply the data change after mods load their entries.
ServerEvents.generateData('after_mods', event => {
	// Add creepers to the monster room pool with a selection weight of 15.
	event.setMonsterRoomMobs('minecraft:creeper', 15)
})
```

## What it does

Adds a creeper entry with weight 15. The zombie entry remains available. The probability depends on the other weights in the pool.
