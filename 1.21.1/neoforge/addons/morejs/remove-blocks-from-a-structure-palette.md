---
title: "Remove blocks from a structure palette"
topic_id: addon.morejs.remove-blocks-from-a-structure-palette
kind: guide
addon_id: morejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.morejs.remove-blocks-from-a-structure-palette.example1
---

Requires [MoreJS 1.21.1-0.16.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/morejs_remove-blocks-from-a-structure-palette.js`. Restart Minecraft.

## Syntax

`event.forEachPalettes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `palette => { … }` | Visits each block palette in the structure template. |

`palette.removeIf(predicate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `predicate` | `block => { … }` | Returns true for each entry to remove. |

`forEachPalettes(callback)` visits each palette. `removeIf(predicate)` removes entries where the predicate returns true.

## Example

```javascript
// Remove snow blocks from the top of an igloo template.
MoreJS.structureLoad(event => {
	if (event.id != 'minecraft:igloo/top') return
	// Visit each block palette in this template.
	event.forEachPalettes(palette => {
		palette.removeIf(block => block.id == 'minecraft:snow_block')
	})
})
```

## What it does

Snow blocks were removed from the loaded igloo roof template. This changes future uses of the template and leaves already placed blocks alone.
