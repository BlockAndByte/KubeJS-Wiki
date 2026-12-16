---
layout: wiki
title: "Set equipment icons for a smithing template"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:template_equipment_icons with the settings below.
	event
		.create('kubejs:template_equipment_icons', 'smithing_template')
		.appliesTo('Diamond tools')
		.ingredients('Diamond')
		.appliesToSlotDescription('Add a tool')
		.ingredientsSlotDescription('Add a diamond')
		.equipmentIcons()
})
```

## What it does

Adds `minecraft:container/slot/helmet`, `minecraft:container/slot/sword`, `minecraft:container/slot/chestplate`, `minecraft:container/slot/pickaxe`, `minecraft:container/slot/leggings`, `minecraft:container/slot/axe`, `minecraft:container/slot/boots`, `minecraft:container/slot/hoe`, `minecraft:container/slot/shovel`, `minecraft:container/slot/nautilus_armor`, `minecraft:container/slot/spear` to the base slot’s empty icon list. This registers the template item without adding a smithing recipe.
