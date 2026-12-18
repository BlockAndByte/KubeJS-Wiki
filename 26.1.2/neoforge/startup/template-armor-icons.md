---
title: Set armor icons for a smithing template
topic_id: core.startup.template-armor-icons
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.template-armor-icons.example
section: Startup scripts
related:
  - core.startup.template-ingredients
  - core.startup.template-applies-to
  - core.startup.template-axe-icon
  - core.startup.template-boots-icon
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:template_armor_icons with the settings below.
	event
		// ID, builder type.
		.create('kubejs:template_armor_icons', 'smithing_template')
		.appliesTo('Diamond tools')
		.ingredients('Diamond')
		.appliesToSlotDescription('Add a tool')
		.ingredientsSlotDescription('Add a diamond')
		.armorIcons()
})
```

## What it does

Adds `minecraft:container/slot/helmet`, `minecraft:container/slot/chestplate`, `minecraft:container/slot/leggings`, `minecraft:container/slot/boots` to the base slot’s empty icon list. This registers the template item without adding a smithing recipe.
