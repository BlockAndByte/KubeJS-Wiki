---
title: "Supply a complete item model"
topic_id: core.startup.model-json
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.model-json.example1
---

Save this in `kubejs/startup_scripts/model-json.js`. Restart the server.

## Syntax

`event.create(id).modelJson(model)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'carbon'` | Registry name for the new entry. |
| `model` | `{parent:'minecraft:item/generated',textures:{layer0:'minecraft:item/coal'}}` | Model resource to use. |

`.modelJson(model)` supplies the parent and texture mapping together.

## Example

```javascript
// Select the item registry and supply its callback.
StartupEvents.registry('item', event => {
	// Define the model parent and layer zero texture for the new item.
	event.create('carbon').modelJson({parent:'minecraft:item/generated',textures:{layer0:'minecraft:item/coal'}})
})
```

## What it does

The loaded model used the generated item parent and the coal texture.
