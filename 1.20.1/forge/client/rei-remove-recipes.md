---
title: "Hide a crafting recipe in REI"
topic_id: core.client.rei-remove-recipes
kind: guide
folders:
  - client_scripts
examples:
  - core.client.rei-remove-recipes.example1
---

Requires Roughly Enough Items 12.1.785 and Cloth Config 11.1.165. Disable JEI and REI Plugin Compatibilities for this setup.

Save this in `kubejs/client_scripts/rei-remove-recipes.js`. Restart Minecraft.

## Syntax

`event.remove(category, recipe)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `category` | `'minecraft:plugins/crafting'` | Category from which to remove the entries. |
| `recipe` | `'minecraft:diamond_hoe'` | Recipe selected for removal. |

`event.remove(category, recipe)` hides a recipe display within the specified REI category.

## Example

```javascript
// Hide the diamond hoe crafting display.
REIEvents.removeRecipes(event => {
	// Give the category first and the recipe ID second.
	event.remove('minecraft:plugins/crafting', 'minecraft:diamond_hoe')
})
```

## What it does

REI’s crafting display registry still contained the diamond hoe recipe but marked it hidden. The diamond pickaxe remained visible. This callback fired twice during the tested load.
