---
title: Set a dungeon spawner weight
topic_id: core.server.set-dungeon-spawner-weight
kind: guide
folders:
  - server_scripts
examples:
  - core.server.set-dungeon-spawner-weight.example
section: Server scripts
related:
  - core.server.set-a-copper-oxidation-target
  - core.server.set-a-copper-waxing-target
  - core.server.set-a-parrot-imitation
  - core.server.set-a-raid-hero-gift
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`event.setMonsterRoomMobs(entityType, weight)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entityType` | `'minecraft:zombie'` | Entity types available to monster room spawners. |
| `weight` | `7` | Relative weight when choosing among entries. |

`ServerEvents.generateData(stage, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stage` | `'after_mods'` | Selects the generation stage. |
| `callback` | `event => { … }` | Runs when `ServerEvents.generateData` fires. |

`event.setMonsterRoomMobs(entityType, weight)` sets a relative selection weight. A weight of 7 does not mean a 7% chance.

`event.setMonsterRoomMobs('minecraft:zombie', 7)` Entity type, weight.

## Example

```javascript
// Generate the data files configured below.
// Phase, generation callback.
ServerEvents.generateData('after_mods', event => {
	// Set monster room mobs using the values below.
	// Entity type, weight.
	event.setMonsterRoomMobs('minecraft:zombie', 7)
})
```

## What it does

Sets the zombie entry in the monster-room mob data map to weight 7.
