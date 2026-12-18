---
title: Set leggings icon for a smithing template
topic_id: core.startup.template-leggings-icon
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.template-leggings-icon.example
section: Startup scripts
related:
  - core.startup.template-ingot-icon
  - core.startup.template-lapis-icon
  - core.startup.template-pickaxe-icon
  - core.startup.template-quartz-icon
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:template_leggings_icon with the settings below.
	event
		// ID, builder type.
		.create('kubejs:template_leggings_icon', 'smithing_template')
		.appliesTo('Diamond tools')
		.ingredients('Diamond')
		.appliesToSlotDescription('Add a tool')
		.ingredientsSlotDescription('Add a diamond')
		.leggingsIcon()
})
```

## What it does

Adds `minecraft:container/slot/leggings` to the base slot’s empty icon list. This registers the template item without adding a smithing recipe.
