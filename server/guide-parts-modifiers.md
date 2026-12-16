---
layout: wiki
title: "Create a stack without attribute modifiers"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log. Changes apply only to the temporary stack.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stack = Item.of('minecraft:diamond_hoe', { 'minecraft:attribute_modifiers': [] })
	console.info(
		'Create a stack without attribute modifiers = ' +
			stack.getAttributeModifiers().modifiers().size()
	)
})
```

## What it does

The empty modifier list overrides the diamond hoe’s usual modifiers. Its size is `0`.
