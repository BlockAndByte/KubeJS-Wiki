---
title: "Choose a set of smithing icons"
topic_id: core.startup.smithing-icon-sets
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.smithing-icon-sets.example1
---

Save this in `kubejs/startup_scripts/smithing-icon-sets.js`. Restart the server.

## Syntax

`event.create(id, type).armorIcons().ingotAndCrystalIcons()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'armor_set'` | Registry name for the new entry. |
| `type` | `'smithing_template'` | Selects the builder type. |

`.armorIcons()` selects the armor preset. The other builders compare tool and combined presets.

## Example

```javascript
// Select the item registry and supply the callback.
StartupEvents.registry('item', event => {
	// Register the armor template ID and type and select both icon sets.
	event.create('armor_set','smithing_template').armorIcons().ingotAndCrystalIcons()
	// Register the tool template ID and type and select both icon sets.
	event.create('tool_set','smithing_template').toolIcons().crystalIcons()
	// Register the equipment template ID and type and select all nine base icons.
	event.create('equipment_set','smithing_template').equipmentIcons()
})
```

### Example with optional settings

Replace `event.create('armor_set','smithing_template')` with the following expression. Keep the rest of the chain in place.

`event.create('armor_set','smithing_template').rarity('rare').fireResistant().glow(true)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant()` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.

## What it does

The armor preset stored four base icons, tools stored five and equipment combined all nine. The crystal preset provided six additional slot icons and the ingot and crystal preset provided seven. The individual icon helpers produced the same sets. The helmet, chestplate, leggings, boots and five tool helpers each supplied one base-slot icon. The seven material helpers each supplied one additional-slot icon. `dustIcon()` selected redstone dust, `shardIcon()` selected amethyst and `lapisIcon()` selected lapis lazuli.
