---
title: "Look up an inventory model with ModifyJS"
topic_id: addon.modifyjs.look-up-an-inventory-model-with-modifyjs
kind: guide
addon_id: modifyjs
section: Addons
folders:
  - client_scripts
examples:
  - addon.modifyjs.look-up-an-inventory-model-with-modifyjs.example1
---

Requires [ModifyJS 1.1.0.3-neoforge](overview.md).

Save this in `kubejs/client_scripts/modifyjs_look-up-an-inventory-model-with-modifyjs.js`. Restart Minecraft.

## Syntax

`MJSRenderUtils.getModel(id, variant)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:diamond'` | Identifies the entry. |
| `variant` | `'inventory'` | Model variant to return. |

`getModel(id, variant)` looks up a baked model. Omitting the variant uses `standalone`. Compare against the missing model before using the result.

## Example

```javascript
// Inspect the inventory model after the player joins.
ClientEvents.loggedIn(event => {
	// Supply the item ID and its inventory variant.
	const model = MJSRenderUtils.getModel('minecraft:diamond', 'inventory')
	console.info('Diamond model found: ' + (model != Client.modelManager.missingModel))
})
```

## What it does

Both model helpers found the diamond inventory model. Each one-argument call matched its explicit standalone lookup.
