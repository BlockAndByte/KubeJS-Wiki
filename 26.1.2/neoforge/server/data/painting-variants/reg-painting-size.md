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
  - core.server.reg-painting-asset
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`size(width, height)` takes dimensions in blocks, with width first.

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.size(2, 2)`, `.assetId('minecraft:fire')`.

## Example

```javascript
// Target the minecraft:painting_variant registry and use the callback to register entries.
ServerEvents.registry('minecraft:painting_variant', event => {
	// Register kubejs:painting_size with the settings below.
	// Width, height.
	event.create('kubejs:painting_size').size(2, 2).assetId('minecraft:fire')
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Look up the registered painting variant.
	const value = Registry.of('minecraft:painting_variant').get('kubejs:painting_size')
	console.info('reg-painting-size ' + (value.width() + ' / ' + value.height()))
})
```

## What it does

Registers a painting variant two blocks wide and two blocks tall. The log reads both dimensions from the registry.
