---
title: Set custom addition icon for a smithing template
topic_id: core.startup.template-add-ingredients-slot-icon
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.template-add-ingredients-slot-icon.example
section: Startup scripts
related:
  - core.startup.template-chestplate-icon
  - core.startup.template-crystal-icons
  - core.startup.template-add-applies-to-slot-icon
  - core.startup.template-diamond-icon
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:template_add_ingredients_slot_icon with the settings below.
	event
		// ID, builder type.
		.create('kubejs:template_add_ingredients_slot_icon', 'smithing_template')
		.appliesTo('Diamond tools')
		.ingredients('Diamond')
		.appliesToSlotDescription('Add a tool')
		.ingredientsSlotDescription('Add a diamond')
		.addIngredientsSlotIcon('minecraft:container/slot/diamond')
})
```

## What it does

Adds `minecraft:container/slot/diamond` to the addition slot’s empty icon list. This registers the template item without adding a smithing recipe.
