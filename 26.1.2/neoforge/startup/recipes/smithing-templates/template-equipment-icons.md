---
title: Set equipment icons for a smithing template
topic_id: core.startup.template-equipment-icons
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.template-equipment-icons.example
section: Startup scripts
related:
  - core.startup.template-dust-icon
  - core.startup.template-emerald-icon
  - core.startup.template-helmet-icon
  - core.startup.template-hoe-icon
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

Call `.equipmentIcons()` on the `smithing_template` builder to add icons for the empty base slot. The template text and icons do not restrict recipe inputs.

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'item'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:template_equipment_icons with the settings below.
	event
		// ID, builder type.
		.create('kubejs:template_equipment_icons', 'smithing_template')
		.appliesTo('Diamond tools')
		.ingredients('Diamond')
		.appliesToSlotDescription('Add a tool')
		.ingredientsSlotDescription('Add a diamond')
		.equipmentIcons()
})
```

## What it does

Adds `minecraft:container/slot/helmet`, `minecraft:container/slot/sword`, `minecraft:container/slot/chestplate`, `minecraft:container/slot/pickaxe`, `minecraft:container/slot/leggings`, `minecraft:container/slot/axe`, `minecraft:container/slot/boots`, `minecraft:container/slot/hoe`, `minecraft:container/slot/shovel`, `minecraft:container/slot/nautilus_armor`, `minecraft:container/slot/spear` to the base slot’s empty icon list. To use the template at a smithing table, you also need a recipe.
