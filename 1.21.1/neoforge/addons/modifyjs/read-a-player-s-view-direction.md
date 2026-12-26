---
title: "Read a player’s view direction"
topic_id: addon.modifyjs.read-a-player-s-view-direction
kind: guide
addon_id: modifyjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.modifyjs.read-a-player-s-view-direction.example1
---

Requires [ModifyJS 1.1.0.3-neoforge](overview.md).

Save this in `kubejs/server_scripts/modifyjs_read-a-player-s-view-direction.js`. Restart Minecraft.

## Syntax

`MJSRenderUtils.getPlayerRayTrace(player, distance)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `event.player` | Player affected by the operation. |
| `distance` | `5` | Maximum distance to trace from the player. |

`getPlayerRayTrace(player, distance)` returns start and end positions and a direction vector.

## Example

```javascript
// Measure the line extending from the joining player's view.
PlayerEvents.loggedIn(event => {
	// Use the player and a distance of five blocks.
	const ray = MJSRenderUtils.getPlayerRayTrace(event.player, 5)
	console.info('Ray length: ' + Math.round(ray.end().distanceTo(ray.start())))
})
```

## What it does

The endpoints were five blocks apart. Each coordinate agreed with its vector and the direction had length one. This measures the ray without checking for a block hit.
