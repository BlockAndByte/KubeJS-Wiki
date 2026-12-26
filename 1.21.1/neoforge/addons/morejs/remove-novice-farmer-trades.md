---
title: "Remove novice farmer trades"
topic_id: addon.morejs.remove-novice-farmer-trades
kind: guide
addon_id: morejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.morejs.remove-novice-farmer-trades.example1
---

Requires [MoreJS 1.21.1-0.16.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/morejs_remove-novice-farmer-trades.js`. Restart Minecraft.

## Syntax

`event.removeVanillaTypedTrades(professions, levels)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `professions` | `['minecraft:farmer']` | Professions whose standard trades should be removed. |
| `levels` | `[1, 1]` | Trading levels affected by the removal. |

`removeVanillaTypedTrades(professions, levels)` accepts a profession list and inclusive level range.

## Example

```javascript
// Limit changes to the novice farmer trade list.
MoreJS.villagerTrades(event => {
	// Supply the farmer profession and the inclusive level range from one to one.
	event.removeVanillaTypedTrades(['minecraft:farmer'], [1, 1])
})
```

## What it does

The first list was empty after the removal. The second list still contained offers.
