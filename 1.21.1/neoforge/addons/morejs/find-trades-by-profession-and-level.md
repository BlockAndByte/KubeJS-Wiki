---
title: "Find trades by profession and level"
topic_id: addon.morejs.find-trades-by-profession-and-level
kind: guide
addon_id: morejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.morejs.find-trades-by-profession-and-level.example1
---

Requires [MoreJS 1.21.1-0.16.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/morejs_find-trades-by-profession-and-level.js`. Restart Minecraft.

## Syntax

`VillagerUtils.getVillagerTrades(profession, level)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `profession` | `farmer` | Profession whose existing trades should be returned. |
| `level` | `1` | Villager trading level whose offers should be returned. |

`getVillagerTrades(profession, level)` returns listings for one level. Omit the level to get all levels.

## Example

```javascript
// Check the farmer's first trade level.
ServerEvents.loaded(event => {
	// Look up the farmer profession.
	const farmer = VillagerUtils.getProfession('minecraft:farmer')
	// Request the farmer's listings at level one.
	const offers = VillagerUtils.getVillagerTrades(farmer, 1)
	console.info('Novice offers available: ' + (offers.size() > 0))
})
```

## What it does

The novice pool contained trades. The full farmer pool included every novice listing and additional trades.
