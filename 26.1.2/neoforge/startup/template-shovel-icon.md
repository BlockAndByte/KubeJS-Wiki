---
title: Set shovel icon for a smithing template
topic_id: core.startup.template-shovel-icon
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.template-shovel-icon.example
section: Startup scripts
related:
  - core.startup.template-quartz-icon
  - core.startup.template-shard-icon
  - core.startup.smithing-slot-icons
  - core.startup.template-sword-icon
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:template_shovel_icon with the settings below.
	event
		// ID, builder type.
		.create('kubejs:template_shovel_icon', 'smithing_template')
		.appliesTo('Diamond tools')
		.ingredients('Diamond')
		.appliesToSlotDescription('Add a tool')
		.ingredientsSlotDescription('Add a diamond')
		.shovelIcon()
})
```

## What it does

Adds `minecraft:container/slot/shovel` to the base slot’s empty icon list. This registers the template item without adding a smithing recipe.
