---
layout: wiki
title: "Set ingot and crystal icons for a smithing template"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:template_ingot_and_crystal_icons with the settings below.
	event
		.create('kubejs:template_ingot_and_crystal_icons', 'smithing_template')
		.appliesTo('Diamond tools')
		.ingredients('Diamond')
		.appliesToSlotDescription('Add a tool')
		.ingredientsSlotDescription('Add a diamond')
		.ingotAndCrystalIcons()
})
```

## What it does

Adds `minecraft:container/slot/ingot`, `minecraft:container/slot/redstone_dust`, `minecraft:container/slot/lapis_lazuli`, `minecraft:container/slot/quartz`, `minecraft:container/slot/diamond`, `minecraft:container/slot/emerald`, `minecraft:container/slot/amethyst_shard` to the addition slot’s empty icon list. This registers the template item without adding a smithing recipe.
