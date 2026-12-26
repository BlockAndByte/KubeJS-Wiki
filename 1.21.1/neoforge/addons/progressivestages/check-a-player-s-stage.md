---
title: "Check a player’s stage"
topic_id: addon.progressivestages.check-a-player-s-stage
kind: guide
addon_id: progressivestages
section: Addons
folders:
  - server_scripts
examples:
  - addon.progressivestages.check-a-player-s-stage.example1
---

Requires [ProgressiveStages 3.2.0](overview.md).

Save this in `kubejs/server_scripts/progressivestages_check-a-player-s-stage.js`. Restart Minecraft.

## Syntax

`ProgressiveStages.has(player, id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `event.player` | Player affected by the operation. |
| `id` | `'showcase:ranger'` | Identifies the entry. |

`has(player, id)` checks a single stage. `hasAny(player, ids)` and `hasAll(player, ids)` check a list.

## Example

```javascript
// Report whether the player already has the Ranger stage.
PlayerEvents.loggedIn(event => {
	// Pass the joining player and the Ranger stage ID.
	const ranger = ProgressiveStages.has(event.player, 'showcase:ranger')
	console.info('Has Ranger: ' + ranger)
})
```

## What it does

A new player lacked Ranger. Granting Ranger changed the result to true and revoking it changed the result back to false. This example only reads the current state.
