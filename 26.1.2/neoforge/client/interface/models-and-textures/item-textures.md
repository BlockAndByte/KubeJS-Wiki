---
title: Generate item textures
topic_id: core.client.item-textures
kind: guide
folders:
  - client_scripts
examples:
  - core.client.item-textures.example
section: Client scripts
related:
  - core.client.item-model
  - core.client.blockstates
  - core.startup.model-properties
  - core.client.model-tints
---

**Folder** [`kubejs/client_scripts/`](../../index.md)

```javascript
// Handle ClientEvents.generateAssets with the callback below.
// Phase, generation callback.
ClientEvents.generateAssets('after_mods', event => {
	// Default item model using the values below.
	event.defaultItemModel('example:gem')
	// Default handheld item model using the values below.
	event.defaultHandheldItemModel('example:wand')
	// Store the load texture result in source.
	const source = event.loadTexture('minecraft:item/diamond')
	console.info('ASSET_SOURCE ' + source)
	// Texture using the values below.
	// Texture ID, image.
	event.texture('example:item/gem', source.copy())
	// Texture using the values below.
	// event.texture: texture ID, image. resize: new width, new height.
	event.texture('example:item/wand', source.copy().resize(16, 16).tint('#66ffff'))
	// Stencil using the values below.
	// Target, stencil, colors.
	event.stencil('example:item/colored', 'minecraft:item/diamond', { '#ffffff': '#ff0000' })
	console.info(
		'ASSET_MASK ' +
			// Target, mask, input.
			event.mask('example:item/masked', 'minecraft:item/diamond', 'minecraft:item/stick')
	)
})
```

## What it does

Loads the vanilla diamond texture. The first copy supplies **gem**. A resized, tinted copy supplies **wand**. The stencil maps white to red. The mask combines the diamond and stick textures. All four PNG resources were present, measured 16 × 16 and had different byte hashes. The mask call returned `true`.

The default and handheld model helpers generated item definitions pointing to `example:item/gem` and `example:item/wand`. This creates resources only.
