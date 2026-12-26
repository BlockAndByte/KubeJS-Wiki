---
title: "Find novice farmer trade listings"
topic_id: addon.morejs.find-novice-farmer-trade-listings
kind: guide
addon_id: morejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.morejs.find-novice-farmer-trade-listings.example1
---

Requires [MoreJS 1.21.1-0.16.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/morejs_find-novice-farmer-trade-listings.js`. Restart Minecraft.

## Syntax

`getVillagerTrades(profession, level)` selects a profession and career level. Omitting the level returns the broader list.

## Example

```javascript
// Check for novice farmer offers when a player joins.
PlayerEvents.loggedIn(event => {
	// Load the MoreJS trade utilities.
	const Trades = Java.loadClass('com.almostreliable.morejs.features.villager.VillagerUtils')
	// Read the farmer profession from Minecraft.
	const farmer = Java.loadClass('net.minecraft.world.entity.npc.VillagerProfession').FARMER
	// Supply the profession and the novice level.
	const offers = Trades.getVillagerTrades(farmer, 1)
	console.info('Novice offers available: ' + !offers.isEmpty())
})
```

## What it does

The novice farmer list contained at least one listing. This reads the trade pool without changing a villager’s offers.
