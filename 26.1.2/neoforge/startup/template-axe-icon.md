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

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:template_axe_icon with the settings below.
	event
		.create('kubejs:template_axe_icon', 'smithing_template')
		.appliesTo('Diamond tools')
		.ingredients('Diamond')
		.appliesToSlotDescription('Add a tool')
		.ingredientsSlotDescription('Add a diamond')
		.axeIcon()
})
```

## What it does

Adds `minecraft:container/slot/axe` to the base slot’s empty icon list. This registers the template item without adding a smithing recipe.
