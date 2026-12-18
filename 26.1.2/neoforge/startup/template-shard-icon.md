---
title: Set shard icon for a smithing template
topic_id: core.startup.template-shard-icon
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.template-shard-icon.example
section: Startup scripts
related:
  - core.startup.template-pickaxe-icon
  - core.startup.template-quartz-icon
  - core.startup.template-shovel-icon
  - core.startup.smithing-slot-icons
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:template_shard_icon with the settings below.
	event
		// ID, builder type.
		.create('kubejs:template_shard_icon', 'smithing_template')
		.appliesTo('Diamond tools')
		.ingredients('Diamond')
		.appliesToSlotDescription('Add a tool')
		.ingredientsSlotDescription('Add a diamond')
		.shardIcon()
})
```

## What it does

Adds `minecraft:container/slot/amethyst_shard` to the addition slot’s empty icon list. This registers the template item without adding a smithing recipe.
