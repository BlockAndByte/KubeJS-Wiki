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

```javascript
// Generate client assets at high priority.
ClientEvents.highPriorityAssets(event=>{
	// Use the token identifier for the model and its texture.
	event.defaultItemModel('kubejs:token')
})
```

## What it does

The generated JSON used the Minecraft generated-item parent and the layer zero texture path kubejs:item/token. This only creates a model definition. Supply the matching texture and item separately.
