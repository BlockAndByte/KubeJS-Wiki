---
title: "Populate a JEI category"
topic_id: addon.kubejs-additions.populate-a-jei-category
kind: guide
addon_id: kubejs-additions
section: Addons
folders:
  - client_scripts
examples:
  - addon.kubejs-additions.populate-a-jei-category.example1
---

Requires [KubeJS Additions kubejsadditions-neoforge-6.0.0](overview.md).

Save this in `kubejs/client_scripts/kubejs-additions_populate-a-jei-category.js`. Restart Minecraft.

## Syntax

`event.custom(id)` selects the list for a registered category. `add(value)` appends one entry. `addAll(values)` appends a list. `getData()` reads the value inside an entry.

## Example

```javascript
// Register a category for a list of crops.
JEIAddedEvents.registerCategories(event => {
	// Supply the category ID and its configuration callback.
	event.custom('kubejs:produce', builder => {
		// Use JEI’s drawing helpers.
		const gui = builder.getJeiHelpers().getGuiHelper()
		builder.title(Text.of('Produce'))
		// Set the background width and height in pixels.
		builder.background(gui.createBlankDrawable(36, 18))
		builder.icon(gui.createDrawableItemStack(Item.of('minecraft:wheat')))
		// Keep the layout empty for this list check.
		builder.handleLookup(() => {})
	})
})

// Populate the client display list.
JEIAddedEvents.registerRecipes(event => {
	// Use the ID from the category above.
	const entries = event.custom('kubejs:produce')
	entries.add('minecraft:wheat')
	entries.addAll(['minecraft:carrot', 'minecraft:potato'])
	console.info('Produce entries: ' + entries.getRecipes().size())
})
```

## What it does

The produce list contained three entries. A separate check changed a wheat entry to carrot and confirmed that a category could accept that entry and reject potato. These entries only affect JEI. The empty layout leaves the entries blank. This example checks the list in the client log and adds no crafting recipes.
