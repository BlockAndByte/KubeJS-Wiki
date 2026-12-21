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

`.ingredients(text)` sets the material description in the tooltip.

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'item'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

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
