---
title: "Write a multipart blockstate"
topic_id: core.client.generator-multipart
kind: guide
folders:
  - client_scripts
examples:
  - core.client.generator-multipart.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/generator-multipart.js`

```javascript
// Write a multipart blockstate.
ClientEvents.highPriorityAssets(event => {
	const g = event.generator
	// Write a multipart blockstate.
	g.blockModel('kubejs:tile', m => m.parent('minecraft:block/stone'))
	// Write a multipart blockstate.
	g.itemModel('kubejs:tile', m => m.parent('kubejs:block/tile'))
	// Write a multipart blockstate.
	g.blockState('kubejs:tile', s => s.simpleVariant('', 'kubejs:block/tile'))
	// Write a multipart blockstate.
	g.multipartState('kubejs:frame', s => s.part('', 'minecraft:block/stone'))
})
```

## What it does

event.generator.multipartState stored the first unconditional part in multipart. The client read minecraft:block/stone from the first part's apply.model field.
