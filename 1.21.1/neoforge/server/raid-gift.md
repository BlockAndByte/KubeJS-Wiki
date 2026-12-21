---
title: "Set a raid hero gift table"
topic_id: core.server.raid-gift
kind: guide
folders:
  - server_scripts
examples:
  - core.server.raid-gift.example1
---

Save this in `kubejs/server_scripts/raid-gift.js`. Restart Minecraft and open a world.

## Syntax

`event.setRaidHeroGifts(profession, lootTable)`

The surrounding `ServerEvents.generateData` callback runs at `'after_mods'`, after mods supply their data maps.

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `profession` | `'minecraft:farmer'` | Villager profession that gives the gift. |
| `lootTable` | `'minecraft:gameplay/fishing/treasure'` | Loot table used for the gift. |

## Example

```javascript
// Apply the data change after mods load their entries.
ServerEvents.generateData('after_mods', event => {
	// Give the farmer the fishing treasure loot table for raid hero gifts.
	event.setRaidHeroGifts('minecraft:farmer', 'minecraft:gameplay/fishing/treasure')
})
```

## What it does

The farmer’s gift entry points to the vanilla fishing treasure table.
