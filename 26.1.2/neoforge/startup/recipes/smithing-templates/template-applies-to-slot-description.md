---
title: Set the smithing base slot description
topic_id: core.startup.template-applies-to-slot-description
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.template-applies-to-slot-description.example
section: Startup scripts
related:
  - core.startup.template-sword-icon
  - core.startup.template-ingredients-slot-description
  - core.startup.template-tool-icons
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'item'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id, type).appliesTo(text).ingredients(text).ingredientsSlotDescription(text).appliesToSlotDescription(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:template_applies_to_slot_description'` | Registry name for the new entry. |
| `type` | `'smithing_template'` | Selects the builder type. |
| `appliesTo.text` | `'Diamond tools'` | Description of the equipment that accepts the smithing template. |
| `ingredients.text` | `'Diamond'` | Text describing the required smithing ingredients. |
| `ingredientsSlotDescription.text` | `'Add a diamond'` | Prompt for the material slot in the smithing interface. |
| `appliesToSlotDescription.text` | `'Diamond tools'` | Prompt for the base item slot in the smithing interface. |

`.appliesToSlotDescription(text)` sets the hint for the base equipment slot.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:template_applies_to_slot_description with the settings below.
	event
		// ID, builder type.
		.create('kubejs:template_applies_to_slot_description', 'smithing_template')
		.appliesTo('Diamond tools')
		.ingredients('Diamond')
		.ingredientsSlotDescription('Add a diamond')
		.appliesToSlotDescription('Diamond tools')
})
```

## What it does

The registered template uses a translation key ending in `.base_slot_description` for the base item slot. This checks the key before client localization.
