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

Install JEI on the client before starting Minecraft. Without JEI, the script failed because `JEIAddedEvents` was undefined. The check used JEI 19.76.1.484.

## Syntax

`event.custom(id, configure)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:crops'` | Identifies the entry defined by this call. |
| `configure` | `builder => { … }` | Configures the custom recipe category. |

`builder.title(component)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `component` | `Text.of('Crops')` | Text component displayed as the category title. |

`builder.background(drawable)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `drawable` | `gui.createBlankDrawable(92, 38)` | Image drawn behind the recipe. |

`builder.icon(drawable)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `drawable` | `gui.createDrawableItemStack(Item.of('minecraft:wheat'))` | Drawable shown as the category icon. |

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

For bold gold text with italics turned off, replace `Text.of('Crops')` with `Text.of('Crops').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

The category and builder both reported the title Crops, a 92 by 38 background area and a 16-pixel-wide icon. This defines a category without adding recipes. JEI may hide empty categories.
