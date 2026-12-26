---
title: "Generate bow and crossbow model files"
topic_id: addon.rangedjs.generate-bow-and-crossbow-model-files
kind: guide
addon_id: rangedjs
section: Addons
folders:
  - client_scripts
examples:
  - addon.rangedjs.generate-bow-and-crossbow-model-files.example1
---

Requires [RangedJS 1.3.1-neoforge-1.21.1](overview.md).

Save this in `kubejs/client_scripts/rangedjs_generate-bow-and-crossbow-model-files.js`. Restart Minecraft.

## Syntax

`event.easyBowModel(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:longbow'` | Identifies the entry. |

`event.easyCrossbowModel(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:repeater'` | Identifies the entry. |

`easyBowModel(id)` and `easyCrossbowModel(id)` generate client resources for the given item IDs.

## Example

```javascript
// Generate model definitions for two weapon IDs.
ClientEvents.generateAssets('after_mods', event => {
	event.easyBowModel('kubejs:longbow')
	event.easyCrossbowModel('kubejs:repeater')
})
```

## What it does

Each ID gained a main model and three pulling models. The crossbow also gained arrow and firework models. These calls do not register items or supply textures. The check verified model resources only.
