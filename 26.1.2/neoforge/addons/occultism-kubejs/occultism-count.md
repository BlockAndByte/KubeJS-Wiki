---
title: Specify a ritual result count
topic_id: addon.occultism-kubejs.occultism-count
kind: guide
addon_id: occultism-kubejs
folders:
  - server_scripts
examples:
  - addon.occultism-kubejs.occultism-count.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Choose an explicit stack size for an Occultism result.

```javascript
// Run after the player enters the world.
PlayerEvents.loggedIn(event => {
	// Build a result containing five sticks.
	// Item, count.
	const sticks = RecipeResult.of('minecraft:stick', 5)
	console.info('Ritual result size ' + sticks.stack.getCount())
})
```

## What it does

The result contains five sticks. Calling the same method with just the item ID produced one. This script does not register a ritual.

## Ritual results

A stick result defaulted to count one. Supplying five produced a stack of five. With Theurgy present, the global RecipeResult helper created an Occultism result.
