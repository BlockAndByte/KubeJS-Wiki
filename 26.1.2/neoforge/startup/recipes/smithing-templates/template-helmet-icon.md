---
title: Set helmet icon for a smithing template
topic_id: core.startup.template-helmet-icon
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.template-helmet-icon.example
section: Startup scripts
related:
  - core.startup.template-emerald-icon
  - core.startup.template-equipment-icons
  - core.startup.template-hoe-icon
  - core.startup.template-ingot-and-crystal-icons
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

Call `.helmetIcon()` on the `smithing_template` builder to add an icon for the empty base slot. The template text and icons do not restrict recipe inputs.

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'item'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:template_helmet_icon with the settings below.
	event
		// ID, builder type.
		.create('kubejs:template_helmet_icon', 'smithing_template')
		.appliesTo('Diamond tools')
		.ingredients('Diamond')
		.appliesToSlotDescription('Add a tool')
		.ingredientsSlotDescription('Add a diamond')
		.helmetIcon()
})
```

## What it does

Adds `minecraft:container/slot/helmet` to the base slot’s empty icon list. To use the template at a smithing table, you also need a recipe.
