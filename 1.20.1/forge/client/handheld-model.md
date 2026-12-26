---
title: "Generate a handheld item model"
topic_id: core.client.handheld-model
kind: guide
folders:
  - client_scripts
examples:
  - core.client.handheld-model.example1
---

Save this in `kubejs/client_scripts/handheld-model.js`. Restart Minecraft.

## Syntax

`event.defaultHandheldItemModel(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:wand'` | Identifies the entry. |

`event.defaultHandheldItemModel(id)` generates a model with the handheld parent. It does not create the item or its texture.

## Example

```javascript
// Generate client assets at high priority.
ClientEvents.highPriorityAssets(event=>{
	// Generate a handheld model for the wand ID.
	event.defaultHandheldItemModel('kubejs:wand')
})
```

## What it does

The wand model used the Minecraft handheld parent and the layer zero texture path kubejs:item/wand. This check read the generated JSON.
