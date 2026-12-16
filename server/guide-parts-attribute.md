---
layout: wiki
title: "Check for item attribute modifiers"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log. Changes apply only to the temporary stack.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stack = Item.of('minecraft:diamond_hoe')
	console.info(
		'Check for item attribute modifiers = ' +
			(stack.getAttributeModifiers().modifiers().size() > 0)
	)
})
```

## What it does

The diamond hoe has at least one attribute modifier, so the comparison returns `true`.
