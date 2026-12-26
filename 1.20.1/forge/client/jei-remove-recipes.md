---
title: "Hide a crafting recipe in JEI"
topic_id: core.client.jei-remove-recipes
kind: guide
folders:
  - client_scripts
examples:
  - core.client.jei-remove-recipes.example1
---

Requires Just Enough Items 15.75.0.244 and MezzConfig 0.7.5. Disable REI for this setup.

Save this in `kubejs/client_scripts/jei-remove-recipes.js`. Restart Minecraft.

## Syntax

`event.remove(category, ids)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `category` | `'minecraft:crafting'` | Category from which to remove the entries. |
| `ids` | `['minecraft:diamond_hoe']` | Identifiers of the entries to remove. |

`event.remove(category, ids)` hides the listed recipe IDs in that JEI category. The server recipe is unchanged.

## Example

```javascript
// Hide the hoe recipe in JEI.
JEIEvents.removeRecipes(event => {
	// Give the category first and the recipe IDs second.
	event.remove('minecraft:crafting', ['minecraft:diamond_hoe'])
})
```

## What it does

The diamond hoe disappeared from the visible crafting recipes, while the diamond pickaxe remained. A lookup including hidden recipes still returned the hoe. This controls JEI visibility.
