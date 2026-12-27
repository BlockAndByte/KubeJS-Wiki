---
title: "Choose an armor equip sound"
topic_id: core.startup.armor-equip-sound
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.armor-equip-sound.example1
---

Save this in `kubejs/startup_scripts/armor-equip-sound.js`. Restart the server.

## Syntax

`ItemEvents.armorTierRegistry(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ItemEvents.armorTierRegistry` fires. |

## Example

```javascript
// Define an armor tier at startup.
ItemEvents.armorTierRegistry(event=>{
	// Name the tier smith, inherit iron and customize the new tier.
	event.add('smith','iron',tier=>{
		tier.name='gold'
		tier.equipSound='minecraft:item.armor.equip_gold'
		tier.enchantmentValue=18
		tier.repairIngredient='minecraft:gold_ingot'
	})
})
// Register an item that uses the tier.
StartupEvents.registry('item',event=>{
	// Supply the item ID and helmet type and select the smith tier.
	event.create('smith_helm','helmet').tier('smith')
})
```

### Example with optional settings

Replace `event.create('smith_helm','helmet')` with the following expression. Keep the rest of the chain in place.

`event.create('smith_helm','helmet').rarity('rare').fireResistant().glow(true)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant()` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.

## What it does

The smith helmet's material reported the gold armor equip sound and the name gold. It retained the chosen enchantment value of 18 and accepted gold ingots for repair instead of iron.
