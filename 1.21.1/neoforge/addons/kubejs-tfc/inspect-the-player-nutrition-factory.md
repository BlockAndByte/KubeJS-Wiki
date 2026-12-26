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

`event.factory` reads the current factory. `event.setFactory(factory)` assigns the factory used to create nutrition data.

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
		same: event.factory == factory,
		adapter: event.classForJavaAdapter() != null
	}
})
```

## What it does

The joining player had a factory and an adapter class. Assigning the original factory preserved its identity. This example leaves nutrition behavior unchanged.
