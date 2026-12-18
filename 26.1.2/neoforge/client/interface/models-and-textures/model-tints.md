---
title: Supply an item tint array
topic_id: core.client.model-tints
kind: guide
folders:
  - client_scripts
examples:
  - core.client.model-tints.example
section: Client scripts
related:
  - core.client.item-textures
  - core.startup.model-properties
  - core.startup.tint-an-item-texture
---

**Folder** [`kubejs/client_scripts/`](../../index.md)

```javascript
// Handle ClientEvents.generateAssets with the callback below.
// Phase, generation callback.
ClientEvents.generateAssets('after_mods', event => {
	// Load the JsonArray Java class.
	const array = Java.loadClass('com.google.gson.JsonArray')
	// Item model using the values below.
	// ID, builder callback, tints.
	event.itemModel(
		'example:tinted',
		model => {
			model.parent('minecraft:item/generated')
			// Texture key, texture path.
			model.texture(['layer0'], 'minecraft:item/diamond')
		},
		new array()
	)
})
```

## What it does

The third argument adds a `tints` array to the item definition. This example passes an empty array. This generates a resource without registering new content.
