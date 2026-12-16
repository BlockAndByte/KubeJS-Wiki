---
layout: wiki
title: "Set the smithing base slot description"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:template_applies_to_slot_description with the settings below.
	event
		.create('kubejs:template_applies_to_slot_description', 'smithing_template')
		.appliesTo('Diamond tools')
		.ingredients('Diamond')
		.ingredientsSlotDescription('Add a diamond')
		.appliesToSlotDescription('Diamond tools')
})
```

## What it does

The registered template uses a translation key ending in `.base_slot_description` for the base item slot. This checks the key before client localization.
