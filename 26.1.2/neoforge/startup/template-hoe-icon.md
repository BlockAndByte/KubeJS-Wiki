---
title: Set hoe icon for a smithing template
topic_id: core.startup.template-hoe-icon
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.template-hoe-icon.example
section: Startup scripts
related:
  - core.startup.template-equipment-icons
  - core.startup.template-helmet-icon
  - core.startup.template-ingot-and-crystal-icons
  - core.startup.template-ingot-icon
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:template_hoe_icon with the settings below.
	event
		// ID, builder type.
		.create('kubejs:template_hoe_icon', 'smithing_template')
		.appliesTo('Diamond tools')
		.ingredients('Diamond')
		.appliesToSlotDescription('Add a tool')
		.ingredientsSlotDescription('Add a diamond')
		.hoeIcon()
})
```

## What it does

Adds `minecraft:container/slot/hoe` to the base slot’s empty icon list. This registers the template item without adding a smithing recipe.
