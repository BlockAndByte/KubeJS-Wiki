---
title: "Inspect updated farmer trades"
topic_id: addon.morejs.inspect-updated-farmer-trades
kind: guide
addon_id: morejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.morejs.inspect-updated-farmer-trades.example1
---

Requires [MoreJS 1.21.1-0.16.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/morejs_inspect-updated-farmer-trades.js`. Restart Minecraft.

## Syntax

`MoreJS.postUpdateOffers(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs after the available offers are updated. |

`event.isProfession(profession)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `profession` | `farmer` | Profession the villager must have to match. |

`postUpdateOffers(callback)` exposes the updated trades. `isProfession(profession)` selects a profession and `allOffers` contains the offers.

## Example

```javascript
// Check offers after the game finishes updating them.
MoreJS.postUpdateOffers(event => {
	if (event.isWanderer() || !event.isVillager()) return
	// Select the farmer profession.
	const farmer = VillagerUtils.getProfession('minecraft:farmer')
	if (event.isProfession(farmer)) {
		console.info('Farmer has offers: ' + (event.allOffers.size() > 0))
	}
})
```

## What it does

The farmer had offers after the update. A wandering trader did not print the farmer message.
