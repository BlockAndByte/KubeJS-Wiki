---
title: "Read the Empowerer recipe ID"
topic_id: addon.kubejs-actually-additions.read-the-empowerer-recipe-id
kind: guide
addon_id: kubejs-actually-additions
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-actually-additions.read-the-empowerer-recipe-id.example1
---

Requires [KubeJS Actually Additions 1.21.1-0.4.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/kubejs-actually-additions_read-the-empowerer-recipe-id.js`. Restart Minecraft.

## Syntax

`recipeId` identifies the recipe carried by the event. `recipe` gives you its recipe object.

## Example

```javascript
// Inspect the recipe ID in a sample Empowerer event.
PlayerEvents.loggedIn(event => {
	// Look up the original Diamatine recipe.
	const recipe = event.server.recipeManager.byKey('actuallyadditions:empowering/diamatine')
	if (!recipe.isPresent()) return
	// Load the event type supplied by the addon.
	const Empower = Java.loadClass('com.almostreliable.kubeaa.event.EmpowerEvent')
	// Read the position of the player.
	const pos = event.player.blockPosition()
	// Supply the level, position, block state, recipe holder and player UUID.
	const sample = new Empower(event.level, pos, event.level.getBlockState(pos), recipe.get(), event.player.uuid)
	console.info('Recipe: ' + sample.recipeId)
})
```

## What it does

The sample reported the original Diamatine recipe ID. No machine ran and no ingredients were consumed.
