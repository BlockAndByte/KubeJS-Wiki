---
layout: wiki
title: "Create a stack with the unbreakable component"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log. Changes apply only to the temporary stack.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stack = Item.of('minecraft:diamond_hoe', { 'minecraft:unbreakable': {} })
	console.info(
		'Create a stack with the unbreakable component = ' +
			(stack.get('minecraft:unbreakable') != null)
	)
})
```

## What it does

The component is present on this diamond hoe. Its value is an empty object because the component only needs to be present.
