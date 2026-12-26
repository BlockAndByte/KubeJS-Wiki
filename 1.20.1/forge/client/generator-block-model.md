---
title: "Generate a block model"
topic_id: core.client.generator-block-model
kind: guide
folders:
  - client_scripts
examples:
  - core.client.generator-block-model.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/generator-block-model.js`

## Syntax

`g.blockModel(id, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:tile'` | Resource identifier of the generated model or state. |
| `callback` | `m => { … }` | Specifies the parent and textures of the block model. |

`g.blockModel(id, callback)` writes the block model. Here it inherits from the stone model.

## Example

```javascript
// Generate a block model.
ClientEvents.highPriorityAssets(event => {
	// Get the resource generator for this event.
	const g = event.generator
	// Generate a block model.
	g.blockModel('kubejs:tile', m => m.parent('minecraft:block/stone'))
	// Generate a block model.
	g.itemModel('kubejs:tile', m => m.parent('kubejs:block/tile'))
	// Generate a block model.
	g.blockState('kubejs:tile', s => s.simpleVariant('', 'kubejs:block/tile'))
	// Generate a block model.
	g.multipartState('kubejs:frame', s => s.part('', 'minecraft:block/stone'))
})
```

## What it does

event.generator.blockModel wrote the model under models/block/. The saved JSON used minecraft:block/stone as the parent.
