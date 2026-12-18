---
title: Set a painting author
topic_id: core.server.reg-painting-author
kind: guide
folders:
  - server_scripts
examples:
  - core.server.reg-painting-author.example
section: Server scripts
related:
  - core.server.reg-painting-title
  - core.server.reg-painting-size
  - core.server.reg-painting-asset
  - core.server.validate-painting-size
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Target the minecraft:painting_variant registry and use the callback to register entries.
ServerEvents.registry('minecraft:painting_variant', event => {
	// Register kubejs:painting_author with the settings below.
	event
		.create('kubejs:painting_author')
		// Width, height.
		.size(2, 2)
		.assetId('minecraft:fire')
		.author(Text.of('Example Artist'))
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the get result in value.
	const value = Registry.of('minecraft:painting_variant').get('kubejs:painting_author')
	console.info('reg-painting-author ' + value.author().get().string)
})
```

## What it does

Sets the author field to the example text `Example Artist`.
