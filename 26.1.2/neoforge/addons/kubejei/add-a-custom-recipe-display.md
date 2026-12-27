---
title: Add a custom recipe display
topic_id: addon.kubejei.add-a-custom-recipe-display
kind: guide
addon_id: kubejei
folders:
  - client_scripts
examples:
  - addon.kubejei.add-a-custom-recipe-display.example
section: Addons
---

**Folder** [`kubejs/client_scripts/`](../../client/index.md)

## Syntax

`KubeJEIEvents.registerCategories(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `KubeJEIEvents.registerCategories` fires. |

`event.custom(showcaseId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `showcaseId` | `showcaseId` | Identifies the showcase to create. |

`event.custom(showcaseId).add(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `showcaseId` | `showcaseId` | Identifies the showcase to create. |
| `value` | `{ result: 'minecraft:diamond_hoe' }` | Entry to add to the current collection. |

The first callback defines the layout. `KubeJEIEvents.registerRecipes` supplies a result under the same category ID.

## Example

```javascript
// Store the showcase id identifier for use below.
const showcaseId = 'kubejs:hoe_showcase'

// Handle KubeJEIEvents.registerCategories with the callback below.
KubeJEIEvents.registerCategories(event => {
	// Keep the category for the display setup.
	const category =
		// Create the display category with the shared showcase ID.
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

For bold gold text with italics turned off, replace `Text.of('Hoe crafting showcase')` with `Text.of('Hoe crafting showcase').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

This is a display-only example. It adds a JEI category that displays the vanilla diamond hoe ingredients, output, and a hover tooltip.
