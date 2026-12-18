---
title: Create a stack with the unbreakable component
topic_id: core.server.guide-parts-unbreakable
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-parts-unbreakable.example
section: Server scripts
related:
  - core.server.guide-parts-speed
  - core.server.guide-parts-bundle
  - core.server.guide-parts-modifiers
  - core.server.data-component-visual
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log. Changes apply only to the temporary stack.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Item ID, component values.
	const stack = Item.of('minecraft:diamond_hoe', { 'minecraft:unbreakable': {} })
	console.info(
		'Create a stack with the unbreakable component = ' +
			(stack.get('minecraft:unbreakable') != null)
	)
})
```

## What it does

The component is present on this diamond hoe. Its value is an empty object because the component only needs to be present.
