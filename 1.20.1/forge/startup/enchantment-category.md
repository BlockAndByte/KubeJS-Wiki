---
title: "Choose which equipment accepts an enchantment"
topic_id: core.startup.enchantment-category
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.enchantment-category.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/enchantment-category.js`

Run one example per registry ID. Other articles reuse this ID with different callbacks.

## Syntax

`event.create(id).armor().uncommon().curse().minCost(callback).maxCost(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'type0'` | Registry name for the new entry. |
| `minCost.callback` | `level => { … }` | Calculates the minimum enchanting cost for a level. |
| `maxCost.callback` | `level => { … }` | Calculates the maximum enchanting cost for a level. |

`.armor()` selects all armor. The other registrations compare slot-specific and tool-specific categories.

## Example

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('enchantment', event => {
	event
		.create('type0')
		.armor()
		.uncommon()
		.curse()
		.minCost(level => level * 3)
		.maxCost(level => level + 15)
	// Target helmets.
	event.create('type1').armorHead().veryRare()
	// Target chest armor.
	event.create('type2').armorChest()
	// Target leggings.
	event.create('type3').armorLegs()
	// Target boots.
	event.create('type4').armorFeet()
	// Target fishing rods.
	event.create('type5').fishingRod()
	// Target tridents.
	event.create('type6').trident()
	// Select breakable items.
	event.create('type7').breakable()
	// Target bows.
	event.create('type8').bow()
	// Select wearable items.
	event.create('type9').wearable()
	// Target crossbows.
	event.create('type10').crossbow()
	// Select vanishable items.
	event.create('type11').vanishable()
})
```

### Example with optional settings

Replace `event.create('type0')` with the following expression. Keep the rest of the chain in place.

`event.create('type0').maxLevel(3)`

- `.maxLevel(3)` Caps the enchantment at level 3.

## What it does

Use `armor()` for armor or select a slot with `armorHead()`, `armorChest()`, `armorLegs()` or `armorFeet()`. A helmet also passed `wearable()`. The matching fishing rod, trident, bow and crossbow passed `fishingRod()`, `trident()`, `bow()` and `crossbow()` respectively. A diamond hoe passed both `breakable()` and `vanishable()`. All twelve rejected a stick.
