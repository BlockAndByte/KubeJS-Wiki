---
title: "Tag the caster of a spell"
topic_id: addon.isskjs.tag-the-caster-of-a-spell
kind: guide
addon_id: isskjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.isskjs.tag-the-caster-of-a-spell.example1
---

Requires [Iron’s Spells JS 7.2-3.16-r2](overview.md).

Save this in `kubejs/startup_scripts/isskjs_tag-the-caster-of-a-spell.js`. Restart Minecraft.

## Syntax

`event.create(id).setSchool(school).setMaxLevel(maxLevel).setMinRarity(minRarity).setCastType(castType).onCast(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:marker'` | Registry name for the new entry. |
| `school` | `'irons_spellbooks:fire'` | Spell school used by the spell. |
| `maxLevel` | `2` | Highest permitted level. |
| `minRarity` | `'common'` | Lowest rarity allowed. |
| `castType` | `'instant'` | Casting behavior used when the player casts the spell. |
| `callback` | `context => { … }` | Performs the spell’s action when cast. |

`onCast(callback)` receives the caster, spell level, cast source and magic data.

## Example

```javascript
// Register a spell whose effect is a tag on its caster.
StartupEvents.registry('irons_spellbooks:spells', event => {
	// Choose a fire spell with two levels.
	event.create('kubejs:marker')
		.setSchool('irons_spellbooks:fire')
		.setMaxLevel(2)
		.setMinRarity('common')
		.setCastType('instant')
		.onCast(context => {
			// Read the caster before applying the effect.
			const caster = context.entity
			if (caster.level == context.level && context.playerMagicData && context.castSource) {
				caster.addTag('marker_' + context.spellLevel)
			}
		})
})
```

## What it does

Casting the marker spell at level two with `/cast @s kubejs:marker 2` added the tag `marker_2`. The command checks the cast effect without testing normal mana consumption.
