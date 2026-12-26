---
title: Set the smithing addition slot description
topic_id: core.startup.template-ingredients-slot-description
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.template-ingredients-slot-description.example
section: Startup scripts
related:
  - core.startup.smithing-slot-icons
  - core.startup.template-sword-icon
  - core.startup.template-applies-to-slot-description
  - core.startup.template-tool-icons
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'item'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id, type).appliesTo(text).ingredients(text).appliesToSlotDescription(text).ingredientsSlotDescription(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:template_ingredients_slot_description'` | Registry name for the new entry. |
| `type` | `'smithing_template'` | Selects the builder type. |
| `appliesTo.text` | `'Diamond tools'` | Description of the equipment that accepts the smithing template. |
| `ingredients.text` | `'Diamond'` | Text describing the required smithing ingredients. |
| `appliesToSlotDescription.text` | `'Add a tool'` | Prompt for the base item slot in the smithing interface. |
| `ingredientsSlotDescription.text` | `'Diamond'` | Prompt for the material slot in the smithing interface. |

`.ingredientsSlotDescription(text)` sets the hint for the addition slot.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:template_ingredients_slot_description with the settings below.
	event
		// ID, builder type.
		.create('kubejs:template_ingredients_slot_description', 'smithing_template')
		.appliesTo('Diamond tools')
		.ingredients('Diamond')
		.appliesToSlotDescription('Add a tool')
		.ingredientsSlotDescription('Diamond')
})
```

## What it does

The registered template uses a translation key ending in `.ingredient_slot_description` for the addition slot. This checks the key before client localization.
