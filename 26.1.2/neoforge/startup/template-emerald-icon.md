---
title: Set emerald icon for a smithing template
topic_id: core.startup.template-emerald-icon
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.template-emerald-icon.example
section: Startup scripts
related:
  - core.startup.template-diamond-icon
  - core.startup.template-dust-icon
  - core.startup.template-equipment-icons
  - core.startup.template-helmet-icon
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:template_emerald_icon with the settings below.
	event
		// ID, builder type.
		.create('kubejs:template_emerald_icon', 'smithing_template')
		.appliesTo('Diamond tools')
		.ingredients('Diamond')
		.appliesToSlotDescription('Add a tool')
		.ingredientsSlotDescription('Add a diamond')
		.emeraldIcon()
})
```

## What it does

Adds `minecraft:container/slot/emerald` to the addition slot’s empty icon list. This registers the template item without adding a smithing recipe.
