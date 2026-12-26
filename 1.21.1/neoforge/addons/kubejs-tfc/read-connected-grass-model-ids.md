---
title: "Read connected grass model IDs"
topic_id: addon.kubejs-tfc.read-connected-grass-model-ids
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-tfc.read-connected-grass-model-ids.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-tfc_read-connected-grass-model-ids.js`. Restart Minecraft.

## Syntax

`part.str()`

`part.model(surface)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `surface` | `surface` | Surface on which the model is displayed. |

`part.modelEx(surface)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `surface` | `surface` | Surface on which the model is displayed. |

`part.str()` identifies the variant. Pass the child builder to `part.model(surface)` and `part.modelEx(surface)` to read the two identifiers.

## Example

```javascript
// Collect the model names while the client loads resources.
global.surfaceParts = {}

// Register the parent block for the grass.
StartupEvents.registry('block', event => {
	// Supply the parent ID and its TFC block type.
	const block = event.create('kubejs:grove_dirt', 'tfc:dirt')
	block.grass(surface => {
		// Read the variant and its model generator.
		surface.models((part, model) => {
			// Store both generated IDs under the variant name.
			global.surfaceParts[part.str()] = {
				id: String(part.model(surface)),
				extra: String(part.modelEx(surface))
			}
			model.parent('minecraft:block/stone')
		})
	})
})
```

## What it does

The client recorded 5 distinct grass variants. Both IDs for every variant included `grove`. The stone parent is a placeholder for inspecting model names.
