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
	event.create('type1').armorHead().veryRare()
	event.create('type2').armorChest()
	event.create('type3').armorLegs()
	event.create('type4').armorFeet()
	event.create('type5').fishingRod()
	event.create('type6').trident()
	event.create('type7').breakable()
	event.create('type8').bow()
	event.create('type9').wearable()
	event.create('type10').crossbow()
	event.create('type11').vanishable()
})
```

## What it does

Use `armor()` for armor or select a slot with `armorHead()`, `armorChest()`, `armorLegs()` or `armorFeet()`. A helmet also passed `wearable()`. The matching fishing rod, trident, bow and crossbow passed `fishingRod()`, `trident()`, `bow()` and `crossbow()` respectively. A diamond hoe passed both `breakable()` and `vanishable()`. All twelve rejected a stick.
