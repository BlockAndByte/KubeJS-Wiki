---
title: Set sword icon for a smithing template
topic_id: core.startup.template-sword-icon
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.template-sword-icon.example
section: Startup scripts
related:
  - core.startup.template-shovel-icon
  - core.startup.smithing-slot-icons
  - core.startup.template-ingredients-slot-description
  - core.startup.template-applies-to-slot-description
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:template_sword_icon with the settings below.
	event
		// ID, builder type.
		.create('kubejs:template_sword_icon', 'smithing_template')
		.appliesTo('Diamond tools')
		.ingredients('Diamond')
		.appliesToSlotDescription('Add a tool')
		.ingredientsSlotDescription('Add a diamond')
		.swordIcon()
})
```

## What it does

Adds `minecraft:container/slot/sword` to the base slot’s empty icon list. This registers the template item without adding a smithing recipe.
