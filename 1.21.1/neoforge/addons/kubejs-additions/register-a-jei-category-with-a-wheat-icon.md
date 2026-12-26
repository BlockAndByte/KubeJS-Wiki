---
title: "Register a JEI category with a wheat icon"
topic_id: addon.kubejs-additions.register-a-jei-category-with-a-wheat-icon
kind: guide
addon_id: kubejs-additions
section: Addons
folders:
  - client_scripts
examples:
  - addon.kubejs-additions.register-a-jei-category-with-a-wheat-icon.example1
---

Requires [KubeJS Additions kubejsadditions-neoforge-6.0.0](overview.md).

Save this in `kubejs/client_scripts/kubejs-additions_register-a-jei-category-with-a-wheat-icon.js`. Restart Minecraft.

## Syntax

`custom(id, configure)` creates a category. `title(component)` sets its label. `background(drawable)` and `icon(drawable)` accept JEI drawables.

## Example

```javascript
// Define a client-side category for crop recipes.
JEIAddedEvents.registerCategories(event => {
	// Supply the category ID and a callback that sets its appearance.
	event.custom('kubejs:crops', builder => {
		// Get the drawing helpers provided by JEI.
		const gui = builder.getJeiHelpers().getGuiHelper()
		builder.title(Text.of('Crops'))
		builder.setWidth(92)
		builder.setHeight(38)
		// Supply the background width and height in pixels.
		builder.background(gui.createBlankDrawable(92, 38))
		builder.icon(gui.createDrawableItemStack(Item.of('minecraft:wheat')))
	})
})
```

## What it does

The category and builder both reported the title Crops, a 92 by 38 background area and a 16-pixel-wide icon. This defines a category without adding recipes. JEI may hide empty categories.
