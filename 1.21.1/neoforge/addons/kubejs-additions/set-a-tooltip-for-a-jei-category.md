---
title: "Set a tooltip for a JEI category"
topic_id: addon.kubejs-additions.set-a-tooltip-for-a-jei-category
kind: guide
addon_id: kubejs-additions
section: Addons
folders:
  - client_scripts
examples:
  - addon.kubejs-additions.set-a-tooltip-for-a-jei-category.example1
---

Requires [KubeJS Additions kubejsadditions-neoforge-6.0.0](overview.md).

Save this in `kubejs/client_scripts/kubejs-additions_set-a-tooltip-for-a-jei-category.js`. Restart Minecraft.

Install JEI on the client before starting Minecraft. Without JEI, the script failed because `JEIAddedEvents` was undefined. The check used JEI 19.76.1.484.

## Syntax

`builder.withTooltip(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `(recipe, slots, x, y) => { … }` | Supplies tooltip content for the displayed entry. |

`withTooltip(callback)` receives the recipe, slots and mouse coordinates. Return a list of text components.

## Example

```javascript
// Define a JEI category with a tooltip over its left edge.
JEIAddedEvents.registerCategories(event => {
	// Give the category an ID and set up its appearance.
	event.custom('kubejs:grain_info', builder => {
		// Use JEI’s drawing helpers.
		const gui = builder.getJeiHelpers().getGuiHelper()
		builder.title(Text.of('Grain'))
		// Supply the background width and height.
		builder.background(gui.createBlankDrawable(36, 18))
		builder.icon(gui.createDrawableItemStack(Item.of('minecraft:wheat')))
		// Check the recipe, slots and mouse coordinates for this tooltip.
		builder.withTooltip((recipe, slots, x, y) => x < 18 ? [Text.of('Grain')] : [])
	})
})
```

For bold gold text with italics turned off, replace `Text.of('Grain')` with `Text.of('Grain').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

A direct handler check at X zero returned one component. This example defines a category without entries. JEI may hide it until a recipe is added. The tooltip was not inspected visually.
