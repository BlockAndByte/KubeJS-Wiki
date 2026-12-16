---
layout: wiki
title: "Set nutrition on a stack"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log. Changes apply only to the temporary stack.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stack = Item.of('minecraft:stick', {
		'minecraft:food': { nutrition: 3, saturation: 0.5 }
	})
	console.info('Set nutrition on a stack = ' + stack.get('minecraft:food').nutrition())
})
```

## What it does

Sets the food component’s nutrition to 3 and saturation to 0.5. The log confirms the nutrition value. This check does not establish that the stack can be eaten.
