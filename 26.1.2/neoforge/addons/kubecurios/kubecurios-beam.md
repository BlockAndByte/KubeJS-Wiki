---
title: Show a beam to a player
topic_id: addon.kubecurios.kubecurios-beam
kind: guide
addon_id: kubecurios
folders:
  - server_scripts
examples:
  - addon.kubecurios.kubecurios-beam.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Stand in an open area, look toward the horizon and run `/showbeam` after reloading the server scripts.

> KubeCurios 1.4.1 requires KubeJS 8.0.8 and Curios 15.0.0. NeoForge refused to load it with KubeJS 8.0.9 and Curios 15.0.1. See [KubeCurios dependencies](kubecurios.md#dependencies).

## Syntax

`CuriosUtils.spawnBeam(level, start, end, color, radius, durationTicks, options)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `player.level` | World where the operation takes place. |
| `start` | `start` | Position where the beam begins. |
| `end` | `end` | Position where the beam ends. |
| `color` | `0x55FF55` | Colour used for rendering. |
| `radius` | `0.15` | Distance from the beam’s center line. |
| `durationTicks` | `400` | Length of time in ticks. |
| `options` | `{ viewer: player }` | Additional settings for the beam. |

`CuriosUtils.spawnBeam(level, start, end, color, radius, durationTicks, options)` draws between two positions. The example uses a radius of 0.15 and requests 400 ticks for the specified viewer.

## Example

```javascript
// Draw a short vertical beam in front of the player who ran the command.
// Name, command handler.
ServerEvents.basicPublicCommand('showbeam', event => {
	// Find the player who requested the beam.
	const player = event.player
	// Read the direction the player is facing.
	const look = player.lookAngle
	// Place the bottom of the beam four blocks ahead.
	// X offset, Y offset, Z offset.
	const start = player.position().add(look.x() * 4, 0.5, look.z() * 4)
	// Place the top two blocks above the bottom.
	// X offset, Y offset, Z offset.
	const end = start.add(0, 2, 0)
	// Request a green beam for this viewer and record the result.
	// Level, start, end, color, radius, duration ticks, options.
	const count = CuriosUtils.spawnBeam(player.level, start, end, 0x55FF55, 0.15, 400, { viewer: player })
	console.info('Beam result ' + count)
})
```

## What it does

The command drew a vertical green beam in front of the player. The script requests 400 ticks of visibility and specifies the player as the viewer. Visibility was checked with one connected player.
