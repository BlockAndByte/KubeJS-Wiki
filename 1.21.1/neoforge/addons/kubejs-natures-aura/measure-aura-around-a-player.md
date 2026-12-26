---
title: "Measure aura around a player"
topic_id: addon.kubejs-natures-aura.measure-aura-around-a-player
kind: guide
addon_id: kubejs-natures-aura
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-natures-aura.measure-aura-around-a-player.example1
---

Requires [KubeJS Nature’s Aura 1.0.3](overview.md).

Save this in `kubejs/server_scripts/kubejs-natures-aura_measure-aura-around-a-player.js`. Restart Minecraft.

## Syntax

`AuraChunk.getAuraInArea(level, position, radius)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `event.level` | World where the operation takes place. |
| `position` | `event.player.blockPosition()` | Block position in the level. |
| `radius` | `16` | Radius around the supplied position to sample for aura. |

`getAuraInArea(level, position, radius)` reads the area around a block position. `getSpotAmountInArea` counts the spots in that area.

## Example

```javascript
// Check the aura around the player at login.
PlayerEvents.loggedIn(event => {
	// Use the player's level, block position and a radius of 16.
	const amount = AuraChunk.getAuraInArea(event.level, event.player.blockPosition(), 16)
	console.info('Aura reading available: ' + (amount != null))
})
```

## What it does

The login check returned a reading. In a separate area, storing 500 and draining 200 left 300 above the original reading. The five-argument calls restored the original amount.
