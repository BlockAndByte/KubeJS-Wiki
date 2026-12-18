---
title: Set painting dimensions
topic_id: core.server.reg-painting-size
kind: guide
folders:
  - server_scripts
examples:
  - core.server.reg-painting-size.example
section: Server scripts
related:
  - core.server.reg-painting-author
  - core.server.reg-painting-title
  - core.server.guide-access-wrapper
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Register the content below during startup.
ServerEvents.registry('minecraft:painting_variant', event => {
	// Register kubejs:painting_size with the settings below.
	event.create('kubejs:painting_size').size(2, 2).assetId('minecraft:fire')
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the get result in value.
	const value = Registry.of('minecraft:painting_variant').get('kubejs:painting_size')
	console.info('reg-painting-size ' + (value.width() + ' / ' + value.height()))
})
```

## What it does

Registers a painting variant two blocks wide and two blocks tall. The log reads both dimensions from the registry.
