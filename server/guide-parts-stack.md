---
layout: wiki
title: "Set a stack limit at creation"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log. Changes apply only to the temporary stack.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stack = Item.of('minecraft:stick', { 'minecraft:max_stack_size': 16 })
	console.info('Set a stack limit at creation = ' + stack.getMaxStackSize())
})
```

## What it does

Creates a stick stack with a maximum size of 16. The getter returns `16`.
