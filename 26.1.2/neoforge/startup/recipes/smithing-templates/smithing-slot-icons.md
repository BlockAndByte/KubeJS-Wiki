---
title: Set smithing template icons and hints
topic_id: core.startup.smithing-slot-icons
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.smithing-slot-icons.example
section: Startup scripts
related:
  - core.startup.template-shard-icon
  - core.startup.template-shovel-icon
  - core.startup.template-sword-icon
  - core.startup.template-ingredients-slot-description
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

Give the player visual cues for both empty input slots.

## Syntax

`event.create(id, type).displayName(text).texture(texture).appliesTo(text).ingredients(text).appliesToSlotDescription(text).ingredientsSlotDescription(text).pickaxeIcon().emeraldIcon()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:diamond_test'` | The registry name for the new entry. |
| `type` | `'smithing_template'` | Selects the builder type. |
| `displayName.text` | `'Diamond upgrade'` | Name shown in game for the registered entry. |
| `texture` | `'minecraft:item/diamond'` | Resource location of the texture. |
| `appliesTo.text` | `'Diamond tools'` | Description of the equipment that accepts the smithing template. |
| `ingredients.text` | `'Emerald'` | Text describing the required smithing ingredients. |
| `appliesToSlotDescription.text` | `'Add a diamond tool'` | Prompt for the base item slot in the smithing interface. |
| `ingredientsSlotDescription.text` | `'Add an emerald'` | Prompt for the material slot in the smithing interface. |

Use `.pickaxeIcon()` for the base slot and `.emeraldIcon()` for the addition slot. The two slot descriptions supply the hints.

## Example

```javascript
// Register a smithing template
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Choose the template name, texture, hints and slot icons
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:diamond_test', 'smithing_template')
		.displayName('Diamond upgrade')
		.texture('minecraft:item/diamond')
		.appliesTo('Diamond tools')
		.ingredients('Emerald')
		.appliesToSlotDescription('Add a diamond tool')
		.ingredientsSlotDescription('Add an emerald')
		.pickaxeIcon()
		.emeraldIcon()
})
```

### Example with optional settings

Replace `event.create('kubejs:diamond_test', 'smithing_template')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:diamond_test', 'smithing_template').rarity('rare').fireResistant(true).glow(true)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.

## What it does

The template tooltip lists Diamond tools and Emerald. The smithing screen shows pickaxe and emerald outlines with the two hints on hover. A template alone does not add a recipe.
