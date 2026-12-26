---
title: "Read the local temperature"
topic_id: addon.kubejs-tfc.read-the-local-temperature
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-tfc.read-the-local-temperature.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-tfc_read-the-local-temperature.js`. Restart Minecraft.

## Syntax

`TFC.climate.getCurrentTemperature(level, position)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `player.level` | World where the operation takes place. |
| `position` | `player.blockPosition()` | Block position in the level. |

`getCurrentTemperature(level, position)` samples the current temperature at a block. `getAverageTemperature(level, position)` returns the average there.

## Example

```javascript
// Report the current temperature when a player joins.
PlayerEvents.loggedIn(event => {
	// Locate the joining player.
	const player = event.player
	// Supply the player's level and block position.
	const temperature = TFC.climate.getCurrentTemperature(player.level, player.blockPosition())
	console.info('Temperature available: ' + isFinite(temperature))
	player.tell('Local temperature: ' + temperature)
})
```

## What it does

The login handler obtained a finite temperature value and sent it to the player. The number can change with the location and time.
