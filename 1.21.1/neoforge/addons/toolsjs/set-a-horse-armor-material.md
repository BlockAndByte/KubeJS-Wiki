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

`event.create(id, type).material(id).armorTexture(path)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'kubejs:horse_plate'` | Registry name for the new entry. |
| `type` | `'horse_armor'` | Selects the builder type. |
| `material.id` | `'minecraft:iron'` | Identifies the entry. |
| `path` | `'minecraft:textures/entity/horse/armor/horse_armor_iron.png'` | Location of the resource or file. |

`material(id)` selects an armor material. `armorTexture(path)` takes a resource location for the horse texture.

## Example

```javascript
// Register horse armor using the startup callback.
StartupEvents.registry('item', event => {
	// Give the armor an ID and choose the horse armor type.
	event.create('kubejs:horse_plate', 'horse_armor')
		.material('minecraft:iron')
		.armorTexture('minecraft:textures/entity/horse/armor/horse_armor_iron.png')
})
```

## What it does

The armor used iron. The texture was supplied but its appearance was not checked.
