---
title: Compare hoe speed modifiers
topic_id: core.server.guide-parts-speed
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-parts-speed.example
section: Server scripts
related:
  - core.server.guide-parts-attribute
  - core.server.guide-parts-fire-before
  - core.server.guide-parts-bundle
  - core.server.guide-parts-unbreakable
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log. Changes apply only to the temporary stack. Changes apply only to the temporary stack.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stack = Item.of('minecraft:diamond_hoe')
	console.info('Compare hoe speed modifiers (speed) = ' + stack.attackSpeed)
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Item ID, component values.
	const stack = Item.of('minecraft:wooden_hoe', { 'minecraft:damage': 1 })
	console.info('Compare hoe speed modifiers (speed control) = ' + stack.attackSpeed)
})
```

## What it does

The diamond hoe returns `0` and the wooden hoe returns `-3`. The example reads item values without equipping either tool.
