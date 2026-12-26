---
title: "Configure a magic sword tier"
topic_id: addon.isskjs.configure-a-magic-sword-tier
kind: guide
addon_id: isskjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.isskjs.configure-a-magic-sword-tier.example1
---

Requires [Iron’s Spells JS 7.2-3.16-r2](overview.md).

Save this in `kubejs/startup_scripts/isskjs_configure-a-magic-sword-tier.js`. Restart Minecraft.

## Syntax

`event.create(id, type).addSpell(id, level).setTier(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'kubejs:ember_sword'` | Registry name for the new entry. |
| `type` | `'magic_sword'` | Selects the builder type. |
| `addSpell.id` | `'irons_spellbooks:firebolt'` | Spell added to the item. |
| `level` | `1` | Level assigned to the spell on this item. |
| `callback` | `tier => { … }` | Changes the properties of the tool tier. |

`addSpell(id, level)` selects the spell. `setTier(callback)` exposes the tool properties.

## Example

```javascript
// Register a sword with an embedded spell.
StartupEvents.registry('item', event => {
	// Supply the item ID and the magic sword builder type.
	event.create('kubejs:ember_sword', 'magic_sword')
		// Add the firebolt spell at level one.
		.addSpell('irons_spellbooks:firebolt', 1)
		.setTier(tier => {
			tier.setUses(770)
			tier.setSpeed(7)
			tier.setDamage(5)
			tier.setEnchantmentValue(15)
			tier.setIncorrectBlocksForDrops('minecraft:incorrect_for_iron_tool')
			tier.setRepairIngredient(() => Ingredient.of('minecraft:iron_ingot'))
			// Select attack speed, a negative adjustment and the additive operation.
			tier.addAttribute('minecraft:generic.attack_speed', -2.4, 'add_value')
		})
})
```

## What it does

The registered tier had 770 uses, a speed of seven and a damage bonus of five. Its repair ingredient accepted iron ingots and rejected sticks. This script needs a texture and does not test casting.
