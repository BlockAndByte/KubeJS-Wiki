---
title: Generate an item model
topic_id: core.client.item-model
kind: guide
folders:
  - client_scripts
examples:
  - core.client.item-model.example
section: Client scripts
related:
  - core.client.block-model
  - core.client.item-definition
  - core.client.blockstates
  - core.client.item-textures
---

**Folder** [`kubejs/client_scripts/`](../../index.md)

## Syntax

`ClientEvents.generateAssets(stage, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stage` | `'after_mods'` | Selects the generation stage. |
| `callback` | `event => { … }` | Runs when `ClientEvents.generateAssets` fires. |

## Example

```javascript
// Handle ClientEvents.generateAssets with the callback below.
// Phase, generation callback.
ClientEvents.generateAssets('after_mods', event => {
	// Item model using the values below.
	// ID, builder callback.
	event.itemModel('example:hoe', model => {
		model.parent('minecraft:item/handheld')
		model.textures({ layer0: 'minecraft:item/diamond_hoe' })
	})
})
```

## What it does

Creates the handheld model in `models/item/hoe.json` and an item definition pointing to it in `items/hoe.json`. This generates a resource without registering new content.
