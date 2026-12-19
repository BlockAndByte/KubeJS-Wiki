---
title: "Write a blockstate variant"
topic_id: core.client.generator-variant
kind: guide
folders:
  - client_scripts
examples:
  - core.client.generator-variant.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/generator-variant.js`

```javascript
// Write a blockstate variant.
ClientEvents.highPriorityAssets(event => {
	const g = event.generator
	// Write a blockstate variant.
	g.blockModel('kubejs:tile', m => m.parent('minecraft:block/stone'))
	// Write a blockstate variant.
	g.itemModel('kubejs:tile', m => m.parent('kubejs:block/tile'))
	// Write a blockstate variant.
	g.blockState('kubejs:tile', s => s.simpleVariant('', 'kubejs:block/tile'))
	// Write a blockstate variant.
	g.multipartState('kubejs:frame', s => s.part('', 'minecraft:block/stone'))
})
```

## What it does

event.generator.blockState stored the default variant under an empty key in variants. The client read back the block model ID from the generated file.
