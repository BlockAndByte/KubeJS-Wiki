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

## Syntax

`event.create(id, type).tier(tier)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'sample_sword'` | The registry name for the new entry. |
| `type` | `'sword'` | Selects the builder type. |
| `tier` | `'iron'` | Material tier to use. |

## Example

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('item', event => {
	// The first argument names the entry. The second selects its builder.
	event.create('sample_sword', 'sword').tier('iron')
	// The first argument names the entry. The second selects its builder.
	event.create('sample_pickaxe', 'pickaxe').tier('iron')
	// The first argument names the entry. The second selects its builder.
	event.create('sample_axe', 'axe').tier('iron')
	// The first argument names the entry. The second selects its builder.
	event.create('sample_shovel', 'shovel').tier('iron')
	// The first argument names the entry. The second selects its builder.
	event.create('sample_hoe', 'hoe').tier('iron')
	// The first argument names the entry. The second selects its builder.
	event.create('sample_shears', 'shears')
	// The first argument names the entry. The second selects its builder.
	event.create('durable_shears', 'shears').maxDamage(238)
	// The first argument names the entry. The second selects its builder.
	event.create('sample_helmet', 'helmet').tier('iron')
	// The first argument names the entry. The second selects its builder.
	event.create('sample_chestplate', 'chestplate').tier('iron')
	// The first argument names the entry. The second selects its builder.
	event.create('sample_leggings', 'leggings').tier('iron')
	// The first argument names the entry. The second selects its builder.
	event.create('sample_boots', 'boots').tier('iron')
	// The first argument names the entry. The second selects its builder.
	event.create('record', 'music_disc').song('minecraft:music_disc.cat', 12).analogOutput(7)
	event
		// The first argument names the entry. The second selects its builder.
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

### Example with optional settings

Replace `event.create('durable_shears', 'shears')` with the following expression. Keep the rest of the chain in place.

`event.create('durable_shears', 'shears').rarity('rare').fireResistant().glow(true)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant()` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.

## What it does

Sword, pickaxe, axe, shovel and hoe builders all produced 250 durability with the iron tier. The same tier on helmet, chestplate, leggings and boots gave 165, 240, 225 and 195 respectively.
