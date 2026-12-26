---
title: "Inspect the player nutrition factory"
topic_id: addon.kubejs-tfc.inspect-the-player-nutrition-factory
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-tfc.inspect-the-player-nutrition-factory.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-tfc_inspect-the-player-nutrition-factory.js`. Restart Minecraft.

## Syntax

`event.setFactory(factory)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `factory` | `factory` | Factory used to create the player’s nutrition data. |

`event.factory` reads the current nutrition factory. `event.setFactory(factory)` assigns it to the player.

## Example

```javascript
global.nutrition = {}

// Keep the current nutrition factory and record which player received it.
TFCEvents.customNutrition(event => {
	// Read the factory before assigning it back to the event.
	const factory = event.factory
	event.setFactory(factory)
	// Record the result by player UUID.
	const player = event.player
	global.nutrition[String(player.uuid)] = {
		factory: factory != null,
		same: event.factory == factory
	}
})
```

## What it does

The saved entry for the joining player showed that the factory existed and was unchanged after reassignment.
