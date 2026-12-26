---
title: Set armor icons for a smithing template
topic_id: core.startup.template-armor-icons
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.template-armor-icons.example
section: Startup scripts
related:
  - core.startup.template-ingredients
  - core.startup.template-applies-to
  - core.startup.template-axe-icon
  - core.startup.template-boots-icon
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'item'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id, type).appliesTo(text).ingredients(text).appliesToSlotDescription(text).ingredientsSlotDescription(text).armorIcons()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:template_armor_icons'` | Registry name for the new entry. |
| `type` | `'smithing_template'` | Selects the builder type. |
| `appliesTo.text` | `'Diamond tools'` | Description of the equipment that accepts the smithing template. |
| `ingredients.text` | `'Diamond'` | Text describing the required smithing ingredients. |
| `appliesToSlotDescription.text` | `'Add a tool'` | Prompt for the base item slot in the smithing interface. |
| `ingredientsSlotDescription.text` | `'Add a diamond'` | Prompt for the material slot in the smithing interface. |

Call `.armorIcons()` on the `smithing_template` builder to add icons for the empty base slot. The template text and icons do not restrict recipe inputs.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:template_armor_icons with the settings below.
	event
		// ID, builder type.
		.create('kubejs:template_armor_icons', 'smithing_template')
		.appliesTo('Diamond tools')
		.ingredients('Diamond')
		.appliesToSlotDescription('Add a tool')
		.ingredientsSlotDescription('Add a diamond')
		.armorIcons()
})
```

## What it does

Adds `minecraft:container/slot/helmet`, `minecraft:container/slot/chestplate`, `minecraft:container/slot/leggings`, `minecraft:container/slot/boots` to the base slot’s empty icon list. To use the template at a smithing table, you also need a recipe.
