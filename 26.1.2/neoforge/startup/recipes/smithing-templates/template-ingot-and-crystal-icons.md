---
title: Set ingot and crystal icons for a smithing template
topic_id: core.startup.template-ingot-and-crystal-icons
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.template-ingot-and-crystal-icons.example
section: Startup scripts
related:
  - core.startup.template-helmet-icon
  - core.startup.template-hoe-icon
  - core.startup.template-ingot-icon
  - core.startup.template-lapis-icon
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

Call `.ingotAndCrystalIcons()` on the `smithing_template` builder to add icons for the empty addition slot. The template text and icons do not restrict recipe inputs.

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'item'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:template_ingot_and_crystal_icons with the settings below.
	event
		// ID, builder type.
		.create('kubejs:template_ingot_and_crystal_icons', 'smithing_template')
		.appliesTo('Diamond tools')
		.ingredients('Diamond')
		.appliesToSlotDescription('Add a tool')
		.ingredientsSlotDescription('Add a diamond')
		.ingotAndCrystalIcons()
})
```

## What it does

Adds `minecraft:container/slot/ingot`, `minecraft:container/slot/redstone_dust`, `minecraft:container/slot/lapis_lazuli`, `minecraft:container/slot/quartz`, `minecraft:container/slot/diamond`, `minecraft:container/slot/emerald`, `minecraft:container/slot/amethyst_shard` to the addition slot’s empty icon list. To use the template at a smithing table, you also need a recipe.
