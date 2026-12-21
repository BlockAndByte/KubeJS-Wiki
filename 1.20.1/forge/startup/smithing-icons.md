---
title: "Choose template slot icons"
topic_id: core.startup.smithing-icons
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.smithing-icons.example1
---

Save this in `kubejs/startup_scripts/smithing-icons.js`. Restart the server.

## Syntax

`.hoeIcon()` and `.pickaxeIcon()` add base choices. The diamond and emerald icons belong to the addition slot.

## Example

```javascript
// Register a smithing template in the item registry.
StartupEvents.registry('item', event => {
	// Give the template an ID, an item type and a vanilla texture.
	event.create('pattern', 'smithing_template')
		.texture('minecraft:item/netherite_upgrade_smithing_template')
		.displayName('Garden')
		.appliesTo('Tools')
		.ingredients('Gems')
		.appliesToSlotDescription('Place a tool')
		.ingredientsSlotDescription('Place a gem')
		.hoeIcon().pickaxeIcon()
		.diamondIcon().emeraldIcon()
})
```

## What it does

The template stored the hoe and pickaxe icons for the base slot and the diamond and emerald icons for the addition slot. The inventory model resolved to the vanilla netherite upgrade template sprite. `displayName` set the Garden line in the tooltip. The item’s standard name stayed separate. `appliesTo` and `ingredients` supplied Tools and Gems, and the two slot descriptions read Place a tool and Place a gem. The language generator added five entries, including the display name, the target and the ingredient label.
