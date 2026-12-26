---
title: Set sword icon for a smithing template
topic_id: core.startup.template-sword-icon
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.template-sword-icon.example
section: Startup scripts
related:
  - core.startup.template-shovel-icon
  - core.startup.smithing-slot-icons
  - core.startup.template-ingredients-slot-description
  - core.startup.template-applies-to-slot-description
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'item'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id, type).appliesTo(text).ingredients(text).appliesToSlotDescription(text).ingredientsSlotDescription(text).swordIcon()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:template_sword_icon'` | Registry name for the new entry. |
| `type` | `'smithing_template'` | Selects the builder type. |
| `appliesTo.text` | `'Diamond tools'` | Description of the equipment that accepts the smithing template. |
| `ingredients.text` | `'Diamond'` | Text describing the required smithing ingredients. |
| `appliesToSlotDescription.text` | `'Add a tool'` | Prompt for the base item slot in the smithing interface. |
| `ingredientsSlotDescription.text` | `'Add a diamond'` | Prompt for the material slot in the smithing interface. |

Call `.swordIcon()` on the `smithing_template` builder to add an icon for the empty base slot. The template text and icons do not restrict recipe inputs.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:template_sword_icon with the settings below.
	event
		// ID, builder type.
		.create('kubejs:template_sword_icon', 'smithing_template')
		.appliesTo('Diamond tools')
		.ingredients('Diamond')
		.appliesToSlotDescription('Add a tool')
		.ingredientsSlotDescription('Add a diamond')
		.swordIcon()
})
```

## What it does

Adds `minecraft:container/slot/sword` to the base slot’s empty icon list. To use the template at a smithing table, you also need a recipe.
