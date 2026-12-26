---
title: "Generate a flat item model"
topic_id: core.client.generated-item-model
kind: guide
folders:
  - client_scripts
examples:
  - core.client.generated-item-model.example1
---

Save this in `kubejs/client_scripts/generated-item-model.js`. Restart Minecraft.

## Syntax

`event.defaultItemModel(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:token'` | Identifies the entry. |

`event.defaultItemModel(id)` generates the item model JSON for a flat item. Supply the matching texture separately.

## Example

```javascript
// Generate client assets at high priority.
ClientEvents.highPriorityAssets(event=>{
	// Use the token identifier for the model and its texture.
	event.defaultItemModel('kubejs:token')
})
```

## What it does

The generated JSON used the Minecraft generated-item parent and the layer zero texture path kubejs:item/token. This only creates a model definition. Supply the matching texture and item separately. Adding JSON at `kubejs:models/item/test_asset` through a separate asset event produced one `models/item/test_asset.json` entry in the supplied map.
