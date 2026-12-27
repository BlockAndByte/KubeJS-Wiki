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

`event.create(id, type).texture(texture).displayName(text).appliesTo(text).ingredients(text).appliesToSlotDescription(text).ingredientsSlotDescription(text).hoeIcon().pickaxeIcon().diamondIcon().emeraldIcon()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'pattern'` | Registry name for the new entry. |
| `type` | `'smithing_template'` | Selects the builder type. |
| `texture` | `'minecraft:item/netherite_upgrade_smithing_template'` | Resource location of the texture. |
| `displayName.text` | `'Garden'` | Name shown in game for the registered entry. |
| `appliesTo.text` | `'Tools'` | Description of the equipment that accepts the smithing template. |
| `ingredients.text` | `'Gems'` | Text describing the required smithing ingredients. |
| `appliesToSlotDescription.text` | `'Place a tool'` | Prompt for the base item slot in the smithing interface. |
| `ingredientsSlotDescription.text` | `'Place a gem'` | Prompt for the material slot in the smithing interface. |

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

### Example with optional settings

Replace `event.create('pattern', 'smithing_template')` with the following expression. Keep the rest of the chain in place.

`event.create('pattern', 'smithing_template').rarity('rare').fireResistant().glow(true)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant()` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.

## What it does

The template stored the hoe and pickaxe icons for the base slot and the diamond and emerald icons for the addition slot. The inventory model resolved to the vanilla netherite upgrade template sprite. `displayName` set the Garden line in the tooltip. The item’s standard name stayed separate. `appliesTo` and `ingredients` supplied Tools and Gems, and the two slot descriptions read Place a tool and Place a gem. The language generator added five entries, including the display name, the target and the ingredient label.
