---
title: Set custom base icon for a smithing template
topic_id: core.startup.template-add-applies-to-slot-icon
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.template-add-applies-to-slot-icon.example
section: Startup scripts
related:
  - core.startup.template-crystal-icons
  - core.startup.template-add-ingredients-slot-icon
  - core.startup.template-diamond-icon
  - core.startup.template-dust-icon
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

Call `.addAppliesToSlotIcon(iconId)` on the `smithing_template` builder to add an icon for the empty base slot. The template text and icons do not restrict recipe inputs.

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'item'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:template_add_applies_to_slot_icon with the settings below.
	event
		// ID, builder type.
		.create('kubejs:template_add_applies_to_slot_icon', 'smithing_template')
		.appliesTo('Diamond tools')
		.ingredients('Diamond')
		.appliesToSlotDescription('Add a tool')
		.ingredientsSlotDescription('Add a diamond')
		.addAppliesToSlotIcon('minecraft:container/slot/diamond')
})
```

## What it does

Adds `minecraft:container/slot/diamond` to the base slot’s empty icon list. To use the template at a smithing table, you also need a recipe.
