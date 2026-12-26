---
title: "Hide a recipe category in JEI"
topic_id: core.client.jei-remove-categories
kind: guide
folders:
  - client_scripts
examples:
  - core.client.jei-remove-categories.example1
---

Requires Just Enough Items 15.75.0.244 and MezzConfig 0.7.5. Disable REI for this setup.

Save this in `kubejs/client_scripts/jei-remove-categories.js`. Restart Minecraft.

## Syntax

`event.remove(category)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `category` | `'minecraft:furnace'` | Category from which to remove the entries. |

`event.remove(category)` hides an entire JEI category. Use the JEI category ID, here `minecraft:furnace`.

## Example

```javascript
// Hide the furnace category in JEI.
JEIEvents.removeCategories(event => {
	// Hide the entire furnace category.
	event.remove('minecraft:furnace')
})
```

## What it does

The furnace category disappeared from the visible JEI categories. Crafting remained visible. Use the JEI category ID `minecraft:furnace` for this version.
