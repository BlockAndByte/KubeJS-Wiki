---
layout: wiki
title: "Specify a ritual result count"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Choose an explicit stack size for an Occultism result.

```javascript
// Run after the player enters the world.
PlayerEvents.loggedIn(event => {
	// Build a result containing five sticks.
	const sticks = RecipeResult.of('minecraft:stick', 5)
	console.info('Ritual result size ' + sticks.stack.getCount())
})
```

## What it does

The result contains five sticks. Calling the same method with just the item ID produced one. This script does not register a ritual.
