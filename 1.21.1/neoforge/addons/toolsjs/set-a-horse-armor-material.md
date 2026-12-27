---
title: "Set a horse armor material"
topic_id: addon.toolsjs.set-a-horse-armor-material
kind: guide
addon_id: toolsjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.toolsjs.set-a-horse-armor-material.example1
---

Requires [ToolsJS 0.1.1](overview.md).

Save this in `kubejs/startup_scripts/toolsjs_set-a-horse-armor-material.js`. Restart Minecraft.

## Syntax

`event.create(id, type).material(id).texture(icon).armorTexture(path)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'kubejs:horse_plate'` | Registry name for the new entry. |
| `type` | `'horse_armor'` | Selects the builder type. |
| `material.id` | `'minecraft:iron'` | Identifies the entry. |
| `icon` | `'minecraft:item/iron_horse_armor'` | Uses the vanilla iron horse armor inventory icon. |
| `path` | `'minecraft:textures/entity/horse/armor/horse_armor_iron'` | Sets the equipped texture. ToolsJS adds the file extension. |

`material(id)` selects an armor material. `armorTexture(path)` takes a resource location for the horse texture.

## Example

```javascript
// Register horse armor using the startup callback.
StartupEvents.registry('item', event => {
	// Give the armor an ID and choose the horse armor type.
	event.create('kubejs:horse_plate', 'horse_armor')
		.material('minecraft:iron')
		// Use the vanilla icon and leave the extension off the equipped texture.
		.texture('minecraft:item/iron_horse_armor')
		.armorTexture('minecraft:textures/entity/horse/armor/horse_armor_iron')
})
```

## What it does

The equipped armor matched the vanilla iron horse armor on the same horse. Leave `.png` off the equipped texture path. Including it made ToolsJS request `horse_armor_iron.png.png`, and the horse displayed a black and magenta pattern.
