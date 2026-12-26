---
title: Cancel a diamond particle collision
topic_id: addon.kubejs-oritech.oritech-cancel-diamond
kind: guide
addon_id: kubejs-oritech
folders:
  - server_scripts
examples:
  - addon.kubejs-oritech.oritech-cancel-diamond.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Stop the accelerator from turning two coal dust inputs into a diamond.

## Syntax

`event.cancel()`

In `OritechEvents.particleCollided`, check `event.recipeId` before calling `event.cancel()`. Skip collisions without an ID.

## Example

```javascript
// Cancel only the installed diamond collision recipe.
OritechEvents.particleCollided(event => {
	// A collision can have no matching recipe.
	const id = event.recipeId
	if (id != null && String(id) === 'oritech:particle/diamond') {
		// Prevent the recipe output.
		event.cancel()
	}
})
```

## What it does

At speed 501, two coal dust inputs normally produced a diamond. This handler left the output empty. An ender pearl and an amethyst shard still produced an echo shard at speed 1001.
