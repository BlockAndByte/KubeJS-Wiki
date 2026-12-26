---
title: "Inspect a structure template as it loads"
topic_id: addon.morejs.inspect-a-structure-template-as-it-loads
kind: guide
addon_id: morejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.morejs.inspect-a-structure-template-as-it-loads.example1
---

Requires [MoreJS 1.21.1-0.16.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/morejs_inspect-a-structure-template-as-it-loads.js`. Restart Minecraft.

## Syntax

`event.id`

Identifies the template. `event.palettesSize` counts its block palettes.

`event.getPalette(index)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `index` | `0` | Selects the first palette. |

## Example

```javascript
// Count the block palettes in the upper part of an igloo.
MoreJS.structureLoad(event => {
	if (event.id != 'minecraft:igloo/top') return
	console.info('Igloo palettes: ' + event.palettesSize)
})
```

## What it does

The top of an igloo loaded with one palette and no stored entities. The event size agreed with the loaded template.
