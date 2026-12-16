---
layout: wiki
title: "Set a painting author"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Register the content below during startup.
ServerEvents.registry('minecraft:painting_variant', event => {
	// Register kubejs:painting_author with the settings below.
	event
		.create('kubejs:painting_author')
		.size(2, 2)
		.assetId('minecraft:fire')
		.author(Text.of('Example Artist'))
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the get result in value.
	const value = Registry.of('minecraft:painting_variant').get('kubejs:painting_author')
	console.info('reg-painting-author ' + value.author().get().getString())
})
```

## What it does

Sets the author field to the example text `Example Artist`.
