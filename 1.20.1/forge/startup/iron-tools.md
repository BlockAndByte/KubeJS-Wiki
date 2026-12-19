---
title: "Choose an iron tool tier"
topic_id: core.startup.iron-tools
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.iron-tools.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/iron-tools.js`

```javascript
// Pass the registry ID and registration callback.
StartupEvents.registry('item', event => {
	// Pass the entry ID and builder type.
	event.create('sample_sword', 'sword').tier('iron')
	// Pass the entry ID and builder type.
	event.create('sample_pickaxe', 'pickaxe').tier('iron')
	// Pass the entry ID and builder type.
	event.create('sample_axe', 'axe').tier('iron')
	// Pass the entry ID and builder type.
	event.create('sample_shovel', 'shovel').tier('iron')
	// Pass the entry ID and builder type.
	event.create('sample_hoe', 'hoe').tier('iron')
	// Pass the entry ID and builder type.
	event.create('sample_shears', 'shears')
	// Pass the entry ID and builder type.
	event.create('durable_shears', 'shears').maxDamage(238)
	// Pass the entry ID and builder type.
	event.create('sample_helmet', 'helmet').tier('iron')
	// Pass the entry ID and builder type.
	event.create('sample_chestplate', 'chestplate').tier('iron')
	// Pass the entry ID and builder type.
	event.create('sample_leggings', 'leggings').tier('iron')
	// Pass the entry ID and builder type.
	event.create('sample_boots', 'boots').tier('iron')
	// Pass the entry ID and builder type.
	event.create('record', 'music_disc').song('minecraft:music_disc.cat', 12).analogOutput(7)
	event
		// Pass the entry ID and builder type.
		.create('pattern', 'smithing_template')
		.displayName('Garden')
		.appliesTo('Tools')
		.ingredients('Gems')
		.appliesToSlotDescription('Place a tool')
		.ingredientsSlotDescription('Place a gem')
		.hoeIcon()
		.pickaxeIcon()
		.diamondIcon()
		.emeraldIcon()
})
```

## What it does

Sword, pickaxe, axe, shovel and hoe builders all produced 250 durability with the iron tier. The same tier on helmet, chestplate, leggings and boots gave 165, 240, 225 and 195 respectively.
