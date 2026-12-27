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

Install JEI on the client before starting Minecraft. Without JEI, the script failed because `JEIAddedEvents` was undefined. The check used JEI 19.76.1.484.

## Syntax

`event.custom(id, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:produce'` | Identifies the entry defined by this call. |
| `callback` | `builder => { … }` | Configures the custom recipe category. |

`event.custom(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:produce'` | Identifies the entry defined by this call. |

`entries.add(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:wheat'` | Entry to add to the current collection. |

`entries.addAll(values)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `values` | `['minecraft:carrot', 'minecraft:potato']` | Entries to append to the selected category. |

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

For bold gold text with italics turned off, replace `Text.of('Produce')` with `Text.of('Produce').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

The produce list contained three entries. A separate check changed a wheat entry to carrot and confirmed that a category could accept that entry and reject potato. These entries only affect JEI. The empty layout leaves the entries blank. This example checks the list in the client log and adds no crafting recipes.
