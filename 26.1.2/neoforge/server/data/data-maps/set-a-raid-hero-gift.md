---
title: Set a raid hero gift
topic_id: core.server.set-a-raid-hero-gift
kind: guide
folders:
  - server_scripts
examples:
  - core.server.set-a-raid-hero-gift.example
section: Server scripts
related:
  - core.server.set-dungeon-spawner-weight
  - core.server.set-a-parrot-imitation
  - core.server.set-a-vibration-frequency
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.generateData(stage, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stage` | `'after_mods'` | Selects the generation stage. |
| `callback` | `event => { … }` | Runs when `ServerEvents.generateData` fires. |

`event.setRaidHeroGifts(profession, lootTable)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `profession` | `'minecraft:farmer'` | Villager profession that gives the gift. |
| `lootTable` | `'minecraft:gameplay/hero_of_the_village/librarian_gift'` | Identifies the loot table. |

`event.setRaidHeroGifts('minecraft:farmer', 'minecraft:gameplay/hero_of_the_village/librarian_gift')` Profession, loot table.

## Example

```javascript
// Generate the data files configured below.
// Phase, generation callback.
ServerEvents.generateData('after_mods', event => {
	// Set raid hero gifts using the values below.
	// Profession, loot table.
	event.setRaidHeroGifts(
		'minecraft:farmer',
		'minecraft:gameplay/hero_of_the_village/librarian_gift'
	)
})
```

## What it does

Assigns the librarian gift loot table to the farmer’s raid hero gift entry.
