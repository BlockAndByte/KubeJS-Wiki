---
layout: wiki
title: "Set the smithing addition slot description"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:template_ingredients_slot_description with the settings below.
	event
		.create('kubejs:template_ingredients_slot_description', 'smithing_template')
		.appliesTo('Diamond tools')
		.ingredients('Diamond')
		.appliesToSlotDescription('Add a tool')
		.ingredientsSlotDescription('Diamond')
})
```

## What it does

The registered template uses a translation key ending in `.ingredient_slot_description` for the addition slot. This checks the key before client localization.
