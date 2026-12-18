---
title: Set crystal icons for a smithing template
topic_id: core.startup.template-crystal-icons
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.template-crystal-icons.example
section: Startup scripts
related:
  - core.startup.template-boots-icon
  - core.startup.template-chestplate-icon
  - core.startup.template-add-ingredients-slot-icon
  - core.startup.template-add-applies-to-slot-icon
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:template_crystal_icons with the settings below.
	event
		// ID, builder type.
		.create('kubejs:template_crystal_icons', 'smithing_template')
		.appliesTo('Diamond tools')
		.ingredients('Diamond')
		.appliesToSlotDescription('Add a tool')
		.ingredientsSlotDescription('Add a diamond')
		.crystalIcons()
})
```

## What it does

Adds `minecraft:container/slot/redstone_dust`, `minecraft:container/slot/quartz`, `minecraft:container/slot/emerald`, `minecraft:container/slot/diamond`, `minecraft:container/slot/lapis_lazuli`, `minecraft:container/slot/amethyst_shard` to the addition slot’s empty icon list. This registers the template item without adding a smithing recipe.
