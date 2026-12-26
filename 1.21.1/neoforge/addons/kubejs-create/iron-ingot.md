---
title: "Press iron ingots into sheets"
topic_id: addon.kubejs-create.iron-ingot
kind: guide
addon_id: kubejs-create
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-create.iron-ingot.example1
---

Requires [KubeJS Create 2101.3.1-build.18](overview.md).

Save this in `kubejs/server_scripts/kubejs-create_iron-ingot.js`. Restart Minecraft.

## Syntax

`event.recipes.create.pressing(output, input).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'create:iron_sheet'` | Item or stack produced by the recipe. |
| `input` | `Ingredient.of('#c:ingots/iron')` | Ingredient to process. |
| `id` | `'kubejs:pressing/iron_ingot'` | Recipe ID used to look up or replace this recipe. |

`pressing(output, input)` takes the sheet first and the ingredient second. The leading `#` selects an item tag. Wrap the tag in `Ingredient.of` to specify an item ingredient.

## Example

```javascript
// Replace an existing machine recipe during recipe loading.
ServerEvents.recipes(event => {
	// Remove the original recipe by its exact ID.
	event.remove({ id: 'create:pressing/iron_ingot' })
	// Press one iron sheet from an ingot in the iron tag.
	event.recipes.create.pressing('create:iron_sheet', Ingredient.of('#c:ingots/iron')).id('kubejs:pressing/iron_ingot')
})
```

## What it does

The replacement recipe registered with the iron ingot tag as its input and Create’s iron sheet as its result.
