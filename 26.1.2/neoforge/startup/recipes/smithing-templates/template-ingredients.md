---
title: Describe smithing ingredients
topic_id: core.startup.template-ingredients
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.template-ingredients.example
section: Startup scripts
related:
  - core.startup.template-applies-to
  - core.startup.template-armor-icons
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'item'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id, type).appliesTo(text).appliesToSlotDescription(text).ingredientsSlotDescription(text).ingredients(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:template_ingredients'` | Registry name for the new entry. |
| `type` | `'smithing_template'` | Selects the builder type. |
| `appliesTo.text` | `'Diamond tools'` | Description of the equipment that accepts the smithing template. |
| `appliesToSlotDescription.text` | `'Add a tool'` | Prompt for the base item slot in the smithing interface. |
| `ingredientsSlotDescription.text` | `'Add a diamond'` | Prompt for the material slot in the smithing interface. |
| `ingredients.text` | `'Diamond'` | Text describing the required smithing ingredients. |

`.ingredients(text)` sets the material description in the tooltip.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:template_ingredients with the settings below.
	event
		// ID, builder type.
		.create('kubejs:template_ingredients', 'smithing_template')
		.appliesTo('Diamond tools')
		.appliesToSlotDescription('Add a tool')
		.ingredientsSlotDescription('Add a diamond')
		.ingredients('Diamond')
})
```

## What it does

The template’s server tooltip contains the translation key `item.kubejs.smithing_template.template_ingredients.ingredients`. The client’s localized text is outside this check.
