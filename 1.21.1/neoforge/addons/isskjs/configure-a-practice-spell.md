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
