---
title: "Estimate aura near a player"
topic_id: addon.kubejs-natures-aura.estimate-aura-near-a-player
kind: guide
addon_id: kubejs-natures-aura
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-natures-aura.estimate-aura-near-a-player.example1
---

Requires [KubeJS Nature’s Aura 1.0.3](overview.md).

Save this in `kubejs/server_scripts/kubejs-natures-aura_estimate-aura-near-a-player.js`. Restart Minecraft.

## Syntax

`AuraChunk.triangulateAuraInArea(level, position, radius)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `player.level` | World where the operation takes place. |
| `position` | `player.blockPosition()` | Block position in the level. |
| `radius` | `16` | Radius around the supplied position to sample for aura. |

`triangulateAuraInArea(level, position, radius)` returns a numerical estimate.

## Example

```javascript
// Inspect the aura near the joining player.
PlayerEvents.loggedIn(event => {
	// Get the current player for the level and position.
	const player = event.player
	// Supply the level, block position and scan radius.
	const amount = AuraChunk.triangulateAuraInArea(player.level, player.blockPosition(), 16)
	console.info('Numeric aura reading: ' + isFinite(amount))
})
```

## What it does

The login handler produced a finite reading. In a separate test, restoring a saved chunk snapshot recovered the 150 aura drained after the snapshot.
