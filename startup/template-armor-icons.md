---
layout: wiki
title: "Set armor icons for a smithing template"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:template_armor_icons with the settings below.
	event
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
