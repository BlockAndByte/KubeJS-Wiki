---
title: "Read a stage variable"
topic_id: addon.progressivestages.read-a-stage-variable
kind: guide
addon_id: progressivestages
section: Addons
folders:
  - server_scripts
examples:
  - addon.progressivestages.read-a-stage-variable.example1
---

Requires [ProgressiveStages 3.2.0](overview.md).

Save this in `kubejs/server_scripts/progressivestages_read-a-stage-variable.js`. Restart Minecraft.

## Syntax

`ProgressiveStages.variable(player, id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `event.player` | Player affected by the operation. |
| `id` | `'showcase:grandmaster/mastery_points'` | Identifies the entry. |

`variable(player, id)` reads an existing variable. This example requires the Grandmaster showcase definition shipped with ProgressiveStages 3.2.0. The variable uses team scope.

## Example

```javascript
// Read a variable defined in the Grandmaster showcase stage.
PlayerEvents.loggedIn(event => {
	// Look up this player's team and the mastery points variable.
	const points = ProgressiveStages.variable(event.player, 'showcase:grandmaster/mastery_points')
	console.info('Mastery points: ' + points)
})
```

## What it does

A fresh team started with zero points. Setting the variable to 5, adding 3 and subtracting 2 left 6. A counter with the same ID was independent.
