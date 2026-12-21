---
title: "Generate an item model"
topic_id: core.client.generator-item-model
kind: guide
folders:
  - client_scripts
examples:
  - core.client.generator-item-model.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/generator-item-model.js`

## Syntax

`g.itemModel(id, callback)` defines the inventory model using the generated block model as its parent.

## Example

```javascript
// Generate an item model.
ClientEvents.highPriorityAssets(event => {
	// Get the resource generator for this event.
	const g = event.generator
	// Generate an item model.
	g.blockModel('kubejs:tile', m => m.parent('minecraft:block/stone'))
	// Generate an item model.
	g.itemModel('kubejs:tile', m => m.parent('kubejs:block/tile'))
	// Generate an item model.
	g.blockState('kubejs:tile', s => s.simpleVariant('', 'kubejs:block/tile'))
	// Generate an item model.
	g.multipartState('kubejs:frame', s => s.part('', 'minecraft:block/stone'))
})
```

## What it does

event.generator.itemModel wrote the model under models/item/. Its parent pointed to the generated block model. AssetJsonGenerator.asItemModelLocation returned the matching path without the .json extension.
