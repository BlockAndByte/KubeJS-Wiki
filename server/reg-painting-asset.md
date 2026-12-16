---
layout: wiki
title: "Reuse a vanilla painting asset"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Register the content below during startup.
ServerEvents.registry('minecraft:painting_variant', event => {
	// Register kubejs:painting_asset with the settings below.
	event.create('kubejs:painting_asset').size(2, 2).assetId('minecraft:fire')
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the get result in value.
	const value = Registry.of('minecraft:painting_variant').get('kubejs:painting_asset')
	console.info('reg-painting-asset ' + value.assetId())
})
```

## What it does

Sets the registered painting’s asset ID to `minecraft:fire`. This does not add it to a placement tag.
