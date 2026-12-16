---
layout: wiki
title: "Count items inside a bundle"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log. Changes apply only to the temporary stack. Changes apply only to the temporary stack.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stack = Item.of('minecraft:bundle', {
		'minecraft:bundle_contents': [{ id: 'minecraft:stick', count: 2 }]
	})
	console.info(
		'Count items inside a bundle (bundle) = ' +
			stack.get('minecraft:bundle_contents').items().get(0).count()
	)
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stack = Item.of('minecraft:bundle', {
		'minecraft:bundle_contents': [{ id: 'minecraft:stick', count: 2 }]
	})
	console.info(
		'Count items inside a bundle (bundle slots) = ' +
			stack.get('minecraft:bundle_contents').size()
	)
})
```

## What it does

The first stack contains two sticks. The bundle holds one stack, so the second line reports `1`.
