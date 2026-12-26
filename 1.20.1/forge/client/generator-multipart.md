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

## Syntax

`g.multipartState(id, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:frame'` | Identifies the entry. |
| `callback` | `s => { … }` | Defines parts drawn together for the selected block states. |

`g.multipartState(id, callback)` adds parts to a blockstate. The empty condition applies the part unconditionally.

## Example

```javascript
// Write a multipart blockstate.
ClientEvents.highPriorityAssets(event => {
	// Get the resource generator for this event.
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
