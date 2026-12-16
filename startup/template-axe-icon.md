---
layout: wiki
title: "Set axe icon for a smithing template"
section: Startup scripts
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
