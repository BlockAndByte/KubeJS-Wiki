---
title: Set a stack limit at creation
topic_id: core.server.guide-parts-stack
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-parts-stack.example
section: Server scripts
related:
  - core.server.guide-parts-sound
  - core.server.guide-parts-cost
  - core.server.guide-parts-name
  - core.server.guide-parts-food
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log. Changes apply only to the temporary stack.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Item ID, component values.
	const stack = Item.of('minecraft:stick', { 'minecraft:max_stack_size': 16 })
	console.info('Set a stack limit at creation = ' + stack.maxStackSize)
})
```

## What it does

Creates a stick stack with a maximum size of 16. The getter returns `16`.
