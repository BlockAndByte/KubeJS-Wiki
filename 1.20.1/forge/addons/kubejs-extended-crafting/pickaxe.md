---
title: "Add a pickaxe to an extended table"
topic_id: addon.kubejs-extended-crafting.pickaxe
kind: guide
addon_id: kubejs-extended-crafting
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-extended-crafting.pickaxe.example1
---

Requires [KubeJS Extended Crafting 2001.5](https://www.curseforge.com/minecraft/mc-mods/kubejs-extended-crafting/files/4999728).

`kubejs/server_scripts/kubejs-extended-crafting_pickaxe.js`

## Syntax

`event.recipes.extendedcrafting.shaped_table(output, rows, key).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:diamond_pickaxe'` | Item or stack produced by the recipe. |
| `rows` | `[ 'DDD', ' S ', ' S ' ]` | Crafting grid pattern, one string per row. |
| `key` | `{ D: 'minecraft:diamond', S: 'minecraft:stick' }` | Maps the grid symbols to ingredients. |
| `id` | `'kubejs:table_pickaxe'` | Recipe ID used to look up or replace this recipe. |

`event.recipes.extendedcrafting.shaped_table(output, rows, key)` reads the pattern from top to bottom. `D` represents a diamond, `S` a stick and each space an empty slot.

## Example

```javascript
// Add the vanilla diamond pickaxe pattern to an Extended Crafting table.
ServerEvents.recipes(event => {
	// Set the output, the three rows and the ingredient key.
	event.recipes.extendedcrafting.shaped_table(
		'minecraft:diamond_pickaxe',
		[
			'DDD',
			' S ',
			' S '
		],
		{
			D: 'minecraft:diamond',
			S: 'minecraft:stick'
		}
	).id('kubejs:table_pickaxe')
})
```

## What it does

The extended crafting table recipe uses the vanilla diamond pickaxe pattern. The server registered `kubejs:table_pickaxe`.
