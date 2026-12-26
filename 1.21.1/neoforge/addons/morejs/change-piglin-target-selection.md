---
title: "Change piglin target selection"
topic_id: addon.morejs.change-piglin-target-selection
kind: guide
addon_id: morejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.morejs.change-piglin-target-selection.example1
---

Requires [MoreJS 1.21.1-0.16.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/morejs_change-piglin-target-selection.js`. Restart Minecraft.

## Syntax

`event.ignoreHoldingCheck()`

`event.behavior` sets the target decision. `ignoreHoldingCheck()` skips the holding check. The example stores the first event under `policy`.

## Example

```javascript
// Ask the piglin to ignore a player during target selection.
MoreJS.piglinPlayerBehavior(event => {
	event.behavior = 'ignore'
	event.ignoreHoldingCheck()
	// Save the first decision on the player for inspection.
	const data = event.player.persistentData
	if (!data.policy) data.policy = {
		player: event.player == event.entity,
		id: event.piglin.type,
		context: event.level != null && event.server != null && event.registries != null,
		none: event.previousTargetPlayer == null,
		calm: !event.aggressiveAlready,
		rule: event.behavior.name(),
		skip: event.isIgnoreHoldingCheck()
	}
})
```

## What it does

The piglin sensor reported an ignore decision and no previous target. After 65 ticks the piglin had no attack target beside the survival player.
