---
title: Describe what a smithing template applies to
topic_id: core.startup.template-applies-to
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.template-applies-to.example
section: Startup scripts
related:
  - core.startup.template-ingredients
  - core.startup.template-armor-icons
  - core.startup.template-axe-icon
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`.appliesTo(text)` sets the equipment description in the tooltip.

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'item'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:template_applies_to with the settings below.
	event
		// ID, builder type.
		.create('kubejs:template_applies_to', 'smithing_template')
		.ingredients('Diamond')
		.appliesToSlotDescription('Add a tool')
		.ingredientsSlotDescription('Add a diamond')
		.appliesTo('Diamond tools')
})
```

## What it does

The template’s server tooltip contains the translation key `item.kubejs.smithing_template.template_applies_to.applies_to`. The client’s localized text is outside this check.
