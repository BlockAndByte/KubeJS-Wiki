---
title: "Set the spread of twisting vines"
topic_id: addon.worldjs.set-the-spread-of-twisting-vines
kind: guide
addon_id: worldjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.worldjs.set-the-spread-of-twisting-vines.example1
---

Requires [WorldJS 1.1.1](overview.md).

Save this in `kubejs/server_scripts/worldjs_set-the-spread-of-twisting-vines.js`. Restart Minecraft.

## Syntax

`event.create(id, type).spreadWidth(width).spreadHeight(height).maxHeight(height)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:vine_patch'` | Registry name for the new entry. |
| `type` | `'minecraft:twisting_vines'` | Selects the builder type. |
| `width` | `5` | Horizontal size of the area. |
| `spreadHeight.height` | `3` | Vertical size of the area. |
| `maxHeight.height` | `9` | Vertical size of the area. |

`spreadWidth(width)` controls horizontal spread. `spreadHeight(height)` controls vertical spread. `maxHeight(height)` sets the height parameter for the vines.

## Example

```javascript
// Configure a patch of twisting vines.
ServerEvents.registry('worldgen/configured_feature', event => {
	// Supply the feature ID and the vanilla twisting vines type.
	event.create('kubejs:vine_patch', 'minecraft:twisting_vines')
		.spreadWidth(5)
		.spreadHeight(3)
		.maxHeight(9)
})
```

## What it does

The stored feature had a spread width of five, a spread height of three and a maximum height setting of nine. This registration does not add the patch to a biome.
