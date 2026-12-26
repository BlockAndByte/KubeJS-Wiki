---
title: "Configure a practice spell"
topic_id: addon.isskjs.configure-a-practice-spell
kind: guide
addon_id: isskjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.isskjs.configure-a-practice-spell.example1
---

Requires [Iron’s Spells JS 7.2-3.16-r2](overview.md).

Save this in `kubejs/startup_scripts/isskjs_configure-a-practice-spell.js`. Restart Minecraft.

## Syntax

`event.create(id).setSchool(school).setMaxLevel(maxLevel).setMinRarity(minRarity).setCastType(castType).setCastTime(ticks).setCooldownSeconds(seconds).setBaseManaCost(baseManaCost).setManaCostPerLevel(manaCostPerLevel).setBaseSpellPower(baseSpellPower).setSpellPowerPerLevel(spellPowerPerLevel).setAllowLooting(enabled).needsLearning(enabled).canBeCraftedBy(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:practice'` | Registry name for the new entry. |
| `school` | `'irons_spellbooks:fire'` | Spell school used by the spell. |
| `maxLevel` | `3` | Highest permitted level. |
| `minRarity` | `'common'` | Lowest rarity allowed. |
| `castType` | `'long'` | Casting behavior used when the player casts the spell. |
| `ticks` | `20` | Time in ticks to finish casting. |
| `seconds` | `4` | Length of time in seconds. |
| `baseManaCost` | `10` | Mana required before level adjustments. |
| `manaCostPerLevel` | `2` | Additional mana required for each level. |
| `baseSpellPower` | `5` | Spell power before level adjustments. |
| `spellPowerPerLevel` | `3` | Power added per spell level. |
| `setAllowLooting.enabled` | `false` | Controls whether the spell is available as loot. |
| `needsLearning.enabled` | `true` | Controls whether the spell must be learned before use. |
| `callback` | `player => { … }` | Decides whether the player can craft this spell. |

`setCastTime(ticks)` uses game ticks. `setCooldownSeconds(seconds)` uses seconds. The mana and power settings each have a base and an increase per level.

## Example

```javascript
// Register a practice spell in the spell registry callback.
StartupEvents.registry('irons_spellbooks:spells', event => {
	// Create the spell and configure its cost and progression.
	event.create('kubejs:practice')
		.setSchool('irons_spellbooks:fire')
		.setMaxLevel(3)
		.setMinRarity('common')
		.setCastType('long')
		.setCastTime(20)
		.setCooldownSeconds(4)
		.setBaseManaCost(10)
		.setManaCostPerLevel(2)
		.setBaseSpellPower(5)
		.setSpellPowerPerLevel(3)
		.setAllowLooting(false)
		.needsLearning(true)
		.canBeCraftedBy(player => false)
})
```

## What it does

The registered fire spell had a three-level cap and a four-second cooldown. It required learning and disallowed crafting and loot. This configuration does not define a casting effect.
