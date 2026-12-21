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

`.appliesToSlotDescription(text)` sets the hint for the base equipment slot.

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'item'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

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
