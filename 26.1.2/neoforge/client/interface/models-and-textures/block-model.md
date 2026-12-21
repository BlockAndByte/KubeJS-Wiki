---
title: Generate a block model
topic_id: core.client.block-model
kind: guide
folders:
  - client_scripts
examples:
  - core.client.block-model.example
section: Client scripts
related:
  - core.startup.block-renderer-event
  - core.startup.entity-renderer-event
  - core.client.item-definition
  - core.client.item-model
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
	// Block model using the values below.
	// ID, builder callback.
	event.blockModel('example:stone', model => {
		model.parent('minecraft:block/cube_all')
		// Texture key, texture path.
		model.texture('all', 'minecraft:block/stone')
	})
})
```

## What it does

Creates `models/block/stone.json` with a cube parent and the stone texture on every face. This generates a resource without registering new content.
