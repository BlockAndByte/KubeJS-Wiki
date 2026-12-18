---
title: KubeJEI
topic_id: addon.kubejei.overview
kind: addon
addon_id: kubejei
folders:
  - client_scripts
examples:
  - addon.kubejei.overview.example
section: Addons
---

Installed version `26.1.2-2.0.0` on Minecraft 26.1.2 NeoForge.

Requires Just Enough Items.

## Add a crafting catalyst

**Folder** [`kubejs/client_scripts/`](../../client/index.md)

```javascript
// Load the RecipeTypes Java class.
const $RecipeTypes = Java.loadClass('mezz.jei.api.constants.RecipeTypes')

// Handle KubeJEIEvents.registerRecipeCatalysts with the callback below.
KubeJEIEvents.registerRecipeCatalysts(event => {
	// Add item catalyst using the values below.
	// Stacks, category ids.
	event.addItemCatalyst([Item.of('minecraft:diamond_hoe')], $RecipeTypes.CRAFTING.getUid())
})
```

### What it does

Shows the diamond hoe in the catalyst column beside JEI's crafting recipes.

## Add a custom recipe display

```javascript
// Store the showcase id identifier for use below.
const showcaseId = 'kubejs:hoe_showcase'

// Handle KubeJEIEvents.registerCategories with the callback below.
KubeJEIEvents.registerCategories(event => {
	// Store the custom result in category.
	const category =
		event.custom(
			showcaseId
		)
	category.title = Text.of('Hoe crafting showcase')
	category.width = 112
	category.height = 58
	category.icon = category.jeiHelpers
		.guiHelper
		.createDrawableItemStack(Item.of('minecraft:diamond_hoe'))
	category.recipeSetHandler = (layout, recipe) => {
		// X, y.
		layout.addInputSlot(12, 9).addItemStack(Item.of('minecraft:diamond'))
		// X, y.
		layout.addInputSlot(30, 9).addItemStack(Item.of('minecraft:diamond'))
		// X, y.
		layout.addInputSlot(30, 27).addItemStack(Item.of('minecraft:stick'))
		// X, y.
		layout.addInputSlot(30, 45).addItemStack(Item.of('minecraft:stick'))
		// X, y.
		layout.addOutputSlot(76, 27).addItemStack(Item.of(recipe.data.result))
	}
	category.tooltipHandler = () => [Text.of('Vanilla diamond hoe ingredients')]
})

// Handle KubeJEIEvents.registerRecipes with the callback below.
KubeJEIEvents.registerRecipes(event => {
	// Add the recipe described by the JSON object below.
	event.custom(
		showcaseId
	).add({ result: 'minecraft:diamond_hoe' })
})
```

### What it does

Adds a JEI category that displays the vanilla diamond hoe ingredients, output, and a hover tooltip. Put the script in `kubejs/client_scripts/`.

## Recipe filtering and category lookup

[Check whether a category exists](kubejei-category-check.md) before relying on it. The [blasting recipe example](kubejei-blasting.md#issues) explains why filtering an entire category worked when filtering individual recipes in a mixed list did not.

[Source repository](https://github.com/ZZZank/KubeJEI) · [All addons](../index.md)
