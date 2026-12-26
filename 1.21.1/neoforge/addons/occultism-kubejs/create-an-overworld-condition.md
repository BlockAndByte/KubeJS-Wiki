---
title: "Create an Overworld condition"
topic_id: addon.occultism-kubejs.create-an-overworld-condition
kind: guide
addon_id: occultism-kubejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.occultism-kubejs.create-an-overworld-condition.example1
---

Requires [Occultism KubeJS 1.21.1-neoforge-1.11.0](overview.md).

Save this in `kubejs/server_scripts/occultism-kubejs_create-an-overworld-condition.js`. Restart Minecraft.

## Syntax

`IsInDimensionCondition.of(key)` creates a condition from a dimension key.

## Example

```javascript
// Prepare a dimension condition when a player joins.
PlayerEvents.loggedIn(event => {
	// Access Minecraft's dimension keys.
	const Level = Java.loadClass('net.minecraft.world.level.Level')
	// Select the Overworld as the required dimension.
	const condition = IsInDimensionCondition.of(Level.OVERWORLD)
	console.info('Dimension condition: ' + (condition != null))
})
```

## What it does

The Overworld key produced a condition. This example does not attach the condition to a ritual.
