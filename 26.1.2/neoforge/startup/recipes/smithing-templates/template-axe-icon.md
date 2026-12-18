---
title: Set axe icon for a smithing template
topic_id: core.startup.template-axe-icon
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.template-axe-icon.example
section: Startup scripts
related:
  - core.startup.template-applies-to
  - core.startup.template-armor-icons
  - core.startup.template-boots-icon
  - core.startup.template-chestplate-icon
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:template_axe_icon with the settings below.
	event
		// ID, builder type.
		.create('kubejs:template_axe_icon', 'smithing_template')
		.appliesTo('Diamond tools')
		.ingredients('Diamond')
		.appliesToSlotDescription('Add a tool')
		.ingredientsSlotDescription('Add a diamond')
		.axeIcon()
})
```

## What it does

Adds `minecraft:container/slot/axe` to the base slot’s empty icon list. To use the template at a smithing table, you also need a recipe.
