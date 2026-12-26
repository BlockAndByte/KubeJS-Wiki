---
title: Generate an item definition
topic_id: core.client.item-definition
kind: guide
folders:
  - client_scripts
examples:
  - core.client.item-definition.example
section: Client scripts
related:
  - core.startup.entity-renderer-event
  - core.client.block-model
  - core.client.item-model
  - core.client.blockstates
---

**Folder** [`kubejs/client_scripts/`](../../index.md)

## Syntax

`ClientEvents.generateAssets(stage, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stage` | `'after_mods'` | Selects the generation stage. |
| `callback` | `event => { … }` | Runs when `ClientEvents.generateAssets` fires. |

`event.itemDefinition(id, model, tints)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'example:tool'` | Identifier of the item whose model definition is written. |
| `model` | `'minecraft:item/diamond_hoe'` | Model resource to use. |
| `tints` | `null` | Colour sources for the model. |

`event.itemDefinition('example:tool', 'minecraft:item/diamond_hoe', null)` ID, model, tints.

## Example

```javascript
// Handle ClientEvents.generateAssets with the callback below.
// Phase, generation callback.
ClientEvents.generateAssets('after_mods', event => {
	// Item definition using the values below.
	// ID, model, tints.
	event.itemDefinition('example:tool', 'minecraft:item/diamond_hoe', null)
})
```

## What it does

Creates `items/tool.json` with a `minecraft:model` reference to the existing diamond hoe model. This generates a resource without registering new content.
