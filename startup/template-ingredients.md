---
layout: wiki
title: "Describe smithing ingredients"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:template_ingredients with the settings below.
	event
		.create('kubejs:template_ingredients', 'smithing_template')
		.appliesTo('Diamond tools')
		.appliesToSlotDescription('Add a tool')
		.ingredientsSlotDescription('Add a diamond')
		.ingredients('Diamond')
})
```

## What it does

The template’s server tooltip contains the translation key `item.kubejs.smithing_template.template_ingredients.ingredients`. The client’s localized text is outside this check.
